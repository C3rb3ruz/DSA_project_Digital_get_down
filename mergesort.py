import csv
from pathlib import Path


def adoption_statistics(path):
    statistics = {}
    with open(path, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        for row in reader:
            if row.get("Outcome Type") != "Adoption":
                continue

            breed = row.get("Breed") or "Unknown breed"
            animal_type = row.get("Animal Type") or "Unknown"
            details = statistics.setdefault(
                breed,
                {"adoption_count": 0, "animal_types": {}, "example": None},
            )
            details["adoption_count"] += 1
            details["animal_types"][animal_type] = (
                details["animal_types"].get(animal_type, 0) + 1
            )
            if details["example"] is None:
                details["example"] = {
                    "name": row.get("Name") or "Name not listed",
                    "age": row.get("Age upon Outcome") or "Age not listed",
                    "sex": row.get("Sex upon Outcome") or "Sex not listed",
                    "color": row.get("Color") or "Color not listed",
                }

    return statistics


def count_adoptions(path):
    return {
        breed: details["adoption_count"]
        for breed, details in adoption_statistics(path).items()
    }


def merge(left, right):
    sorted_arr = []
    i = 0
    j = 0

    while i < len(left) and j < len(right):
        if left[i][1] >= right[j][1]:
            sorted_arr.append(left[i])
            i += 1
        else:
            sorted_arr.append(right[j])
            j += 1

    sorted_arr.extend(left[i:])
    sorted_arr.extend(right[j:])

    return sorted_arr


def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left_half = merge_sort(arr[:mid])
    right_half = merge_sort(arr[mid:])

    return merge(left_half, right_half)


def main():
    csv_path = next(
        Path(__file__).resolve().parent.glob("Austin_Animal_Center_Outcomes*.csv")
    )
    counts = count_adoptions(csv_path)
    sorted_arr = merge_sort(list(counts.items()))
    for item in sorted_arr[:10]:
        print(item)


if __name__ == "__main__":
    main()