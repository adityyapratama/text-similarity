from datasets import load_dataset
import os

save_dir = os.path.join(os.path.dirname(__file__), "backend", "data")
os.makedirs(save_dir, exist_ok=True)

print("Downloading LazarusNLP/stsb_mt_id ...")
dataset = load_dataset("LazarusNLP/stsb_mt_id")

print("Available splits:", list(dataset.keys()))

split_map = {
    "validation": "stsb_id_validation.csv",
    "test": "stsb_id_test.csv",
}

for split, filename in split_map.items():
    df = dataset[split].to_pandas()
    # correlation = skor ground truth 0-5 (bukan score yang 0-1568)
    df = df.rename(columns={"text_1": "sentence1", "text_2": "sentence2"})
    df["score"] = df["correlation"].astype(float)
    df = df[["sentence1", "sentence2", "score"]]
    path = os.path.join(save_dir, filename)
    df.to_csv(path, index=False)
    print(f"  Saved {split} ({len(df)} rows) -> {path}")

print("Done.")
