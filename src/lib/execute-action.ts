import { getErrorMessage } from "@/src/lib/get-error-messages";
import { isRedirectError } from "next/dist/client/components/redirect-error";

type ExecuteActionOptions<T> = {
  actionFn: () => Promise<T>;
};

const executeAction = async <T>({
  actionFn,
}: ExecuteActionOptions<T>): Promise<T> => {
  try {
    return await actionFn();
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    } else {
      throw new Error(getErrorMessage(error));
    }
  }
};

export { executeAction };
