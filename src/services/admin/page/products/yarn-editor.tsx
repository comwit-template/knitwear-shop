"use client";
import { Button } from "@/lib/components/ui/button";
import { Checkbox } from "@/lib/components/ui/checkbox";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import { CARE_MARKS, YARN_WEIGHTS, type ProductDetail } from "@/lib/commerce";

type Yarn = NonNullable<ProductDetail["yarn"]>;
const FIRST: Yarn = { weight: "mid", gauge: "", widthCm: 9, care: [] };

/** 실의 두께와 조직 사진의 실제 크기, 세탁 그림. 비우면 실로 고르기에 나오지 않는다. */
export function YarnEditor({
  yarn,
  onChange,
}: {
  yarn: Yarn | null;
  onChange(yarn: Yarn | null): void;
}) {
  if (!yarn)
    return (
      <Button type="button" variant="outline" onClick={() => onChange(FIRST)}>
        실 정보 적기
      </Button>
    );
  const update = (patch: Partial<Yarn>) => onChange({ ...yarn, ...patch });
  return (
    <div className="space-y-5">
      <div className="flex gap-2" role="group" aria-label="실 두께">
        {YARN_WEIGHTS.map(({ id, name }) => (
          <Button
            key={id}
            type="button"
            size="sm"
            variant={yarn.weight === id ? "default" : "outline"}
            aria-pressed={yarn.weight === id}
            onClick={() => update({ weight: id })}
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <TextField label="게이지" helperText="예: 12게이지">
          <Input
            value={yarn.gauge}
            maxLength={40}
            onChange={(event) => update({ gauge: event.target.value })}
          />
        </TextField>
        <TextField
          label="조직 사진의 실제 가로 (cm)"
          helperText="사진에 담긴 니트의 가로 길이입니다. 이 값으로 실물 크기를 맞춥니다."
          required
        >
          <Input
            type="number"
            min={0.5}
            max={100}
            step={0.1}
            value={yarn.widthCm}
            onChange={(event) =>
              update({ widthCm: Number(event.target.value) })
            }
            required
          />
        </TextField>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-body-sm">
          세탁 그림 {yarn.care.length}/4 · 고른 순서대로 나옵니다
        </legend>
        <div className="grid gap-x-4 sm:grid-cols-2">
          {CARE_MARKS.map(({ id, name, text }) => {
            const checked = yarn.care.includes(id);
            return (
              <label key={id} className="flex items-start gap-3 py-2">
                <Checkbox
                  checked={checked}
                  disabled={!checked && yarn.care.length >= 4}
                  onCheckedChange={(next) =>
                    update({
                      care: next
                        ? [...yarn.care, id]
                        : yarn.care.filter((item) => item !== id),
                    })
                  }
                />
                <span>
                  {name}
                  <span className="block text-body-sm text-muted-foreground">
                    {text}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <Button type="button" variant="outline" onClick={() => onChange(null)}>
        실 정보 빼기
      </Button>
    </div>
  );
}
