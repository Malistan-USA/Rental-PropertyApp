
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

type TextAreaInputProps = {
    name: string;
    labelText?: string;
    defaultValue?: string;
    placeholder?: string;
}

function TextAreaInput({ name, labelText, defaultValue, placeholder }: TextAreaInputProps) {

    return (
        <div className="mb-2">
            <Label htmlFor={name} className="capitalize">
                {labelText || name}
            </Label>
            <Textarea
                id={name}
                name={name}
                defaultValue={defaultValue}
                placeholder={placeholder}
                rows={5}
                required
                className="leading-loose"
            />
        </div>
    )
}

export default TextAreaInput