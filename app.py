from pathlib import Path

from flask import Flask, jsonify, request

import mergesort
import quicksort

app = Flask(__name__)
DATA_FILE = Path(__file__).resolve().parent / (
    "Austin_Animal_Center_Outcomes_(10_01_2013_to_05_05_2025)_20261031.csv"
)


@app.route("/")
def home():
    return jsonify({"message": "Animal outcomes API", "endpoint": "/api/breeds"})


@app.route("/api/breeds")
def get_breeds():
    algorithm = request.args.get("sort", "merge").lower()
    if algorithm not in {"merge", "quick"}:
        return jsonify({"error": "sort must be 'merge' or 'quick'"}), 400
    if not DATA_FILE.is_file():
        app.logger.error("Animal outcomes CSV not found: %s", DATA_FILE)
        return jsonify({"error": "Animal outcomes CSV file was not found"}), 500

    statistics = mergesort.adoption_statistics(DATA_FILE)
    breed_counts = [
        (breed, details["adoption_count"])
        for breed, details in statistics.items()
    ]
    if algorithm == "merge":
        sorted_breeds = mergesort.merge_sort(breed_counts)
    else:
        sorted_breeds = quicksort.quick_sort(breed_counts)

    breeds = []
    for breed, adoption_count in sorted_breeds:
        details = statistics[breed]
        animal_type = max(details["animal_types"].items(), key=lambda item: item[1])[0]
        breeds.append(
            {
                "breed": breed,
                "animalType": animal_type,
                "adoptionCount": adoption_count,
                "example": details["example"],
            }
        )

    return jsonify(
        {
            "algorithm": algorithm,
            "totalBreeds": len(breeds),
            "breeds": breeds,
        }
    )


if __name__ == "__main__":
    app.run(debug=True, port=5000)