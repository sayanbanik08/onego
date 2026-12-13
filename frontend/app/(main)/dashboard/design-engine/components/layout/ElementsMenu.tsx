import { MoreVertical } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";

type ElementsMenuProps = {
    isMenuOpen: boolean;
    setIsMenuOpen: Dispatch<SetStateAction<boolean>>;
    setIsElementsMinimised: Dispatch<SetStateAction<boolean>>;
    setIsElementsFloating: () => void;
    isElementsFloating: boolean;
};

export default function ElementsMenu({
    isMenuOpen,
    setIsMenuOpen,
    setIsElementsMinimised,
    setIsElementsFloating,
    isElementsFloating,
}: ElementsMenuProps) {
    return (
        <>
            <button
                type="button"
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="absolute right-0 flex h-8 w-8 items-center justify-center text-gray-400 transition hover:bg-white hover:text-black"
            >
                <MoreVertical size={18} />
            </button>

            {isMenuOpen && (
                <div className="absolute right-0 top-10 z-50 w-32 border border-neutral-600 bg-neutral-800 p-1 shadow-lg">
                    <button
                        type="button"
                        onClick={() => {
                            setIsElementsMinimised(true);
                            setIsMenuOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left text-sm text-gray-300 transition hover:bg-white hover:text-black"
                    >
                        Minimise
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setIsElementsFloating();
                            setIsMenuOpen(false);
                        }}
                        className="w-full px-3 py-2 text-left text-sm text-gray-300 transition hover:bg-white hover:text-black"
                    >
                        {isElementsFloating ? "Dock" : "Float"}
                    </button>
                </div>
            )}
        </>
    );
}