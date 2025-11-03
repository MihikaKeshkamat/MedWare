import React from "react";
import footer_logo from "../img/footerimg.svg";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 mt-16">
      <div className="mx-auto w-full max-w-screen-xl p-6 lg:py-8">
        <div className="md:flex md:justify-between">
          {/* Logo and Name */}
          <div className="mb-6 md:mb-0 flex flex-col items-start">
            <a href="#" className="flex items-center">
              <img src={footer_logo} className="h-8 mr-3" alt="Medware Logo" />
              <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                Medware
              </span>
            </a>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-12 sm:gap-8 sm:grid-cols-2">
            {/* Follow Us */}
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Follow Us
              </h2>
              <ul className="text-gray-600 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://discord.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    Discord
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Legal
              </h2>
              <ul className="text-gray-600 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <a href="#" className="hover:underline">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Terms &amp; Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700" />

        {/* Bottom Section */}
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
            © 2023{" "}
            <a href="#" className="hover:underline">
              Medware™
            </a>
            . All Rights Reserved.
          </span>

          {/* Social Icons */}
          <div className="flex mt-4 space-x-6 sm:justify-center sm:mt-0">
            {/* Facebook */}
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M22 12c0-5.523-4.477-10-10-10S2 
                     6.477 2 12c0 5.006 3.657 9.128 8.438 
                     9.878v-6.987H7.898v-2.89h2.54V9.797c0-2.507 
                     1.492-3.89 3.777-3.89 1.094 0 2.238.195 
                     2.238.195v2.46h-1.26c-1.243 0-1.63.772-1.63 
                     1.562v1.875h2.773l-.443 2.89h-2.33V21.9C18.343 
                     21.128 22 17.006 22 12z"
                />
              </svg>
              <span className="sr-only">Facebook page</span>
            </a>

            {/* Instagram */}
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12.315 2c2.43 0 2.784.013 3.808.06 
                     1.064.049 1.79.218 2.43.465a4.9 4.9 0 011.772 
                     1.153 4.9 4.9 0 011.153 1.772c.247.64.416 
                     1.366.465 2.43.048 1.024.06 1.379.06 3.808s
                     -.013 2.784-.06 3.808c-.049 1.064-.218 1.79
                     -.465 2.43a4.9 4.9 0 01-1.153 1.772 4.9 
                     4.9 0 01-1.772 1.153c-.64.247-1.366.416
                     -2.43.465-1.024.048-1.379.06-3.808.06s
                     -2.784-.013-3.808-.06c-1.064-.049-1.79
                     -.218-2.43-.465a4.9 4.9 0 01-1.772-1.153 
                     4.9 4.9 0 01-1.153-1.772c-.247-.64-.416
                     -1.366-.465-2.43C2.013 14.784 2 14.43 2 
                     12s.013-2.784.06-3.808c.049-1.064.218
                     -1.79.465-2.43A4.9 4.9 0 013.678 4 4.9 
                     4.9 0 015.45 2.847c.64-.247 1.366-.416 
                     2.43-.465C8.904 2.013 9.258 2 12.315 
                     2zm0 5.838a4.162 4.162 0 100 8.324 
                     4.162 4.162 0 000-8.324zm6.406-.845a1 
                     1 0 11-2 0 1 1 0 012 0zM12.315 9a3 
                     3 0 110 6 3 3 0 010-6z"
                />
              </svg>
              <span className="sr-only">Instagram page</span>
            </a>

            {/* Twitter */}
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8.29 20.251c7.547 0 11.675-6.253 
                         11.675-11.675 0-.178 0-.355-.012-.53A8.348 
                         8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 
                         4.118 4.118 0 001.804-2.27 8.224 
                         8.224 0 01-2.605.996 4.107 4.107 0 
                         00-6.993 3.743A11.65 11.65 0 
                         013.15 4.89a4.106 4.106 0 001.27 
                         5.477A4.072 4.072 0 012.8 9.71v.052a4.108 
                         4.108 0 003.292 4.022 4.095 4.095 0 
                         01-1.853.07 4.108 4.108 0 003.834 
                         2.85A8.233 8.233 0 012 18.407a11.616 
                         11.616 0 006.29 1.84" />
              </svg>
              <span className="sr-only">Twitter page</span>
            </a>

            {/* GitHub */}
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 
                     12.017c0 4.425 2.86 8.18 6.839 
                     9.504.5.092.682-.217.682-.483 
                     0-.237-.009-.868-.014-1.703
                     -2.782.605-3.369-1.34-3.369
                     -1.34-.454-1.158-1.11-1.466
                     -1.11-1.466-.908-.62.069-.608
                     .069-.608 1.004.07 1.533 
                     1.032 1.533 1.032.892 
                     1.529 2.341 1.088 2.91.833
                     .091-.647.35-1.088.636
                     -1.34-2.22-.253-4.555
                     -1.112-4.555-4.944 
                     0-1.09.39-1.983 
                     1.029-2.68-.103-.253
                     -.446-1.27.098-2.647 
                     0 0 .84-.269 2.75 
                     1.025A9.564 9.564 0 
                     0112 6.844c.85.004 1.705.115 
                     2.504.337 1.909-1.294 
                     2.748-1.025 2.748-1.025.546 
                     1.377.202 2.394.1 
                     2.647.64.697 1.028 
                     1.59 1.028 2.68 0 
                     3.842-2.338 4.687
                     -4.565 4.936.359.31.679.921.679 
                     1.855 0 1.338-.012 2.419-.012 
                     2.747 0 .268.18.58.688.482A10.02 
                     10.02 0 0022 12.017C22 
                     6.484 17.523 2 12 2z"
                />
              </svg>
              <span className="sr-only">GitHub account</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
