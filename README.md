<p align="center">
    <img src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/firebase.webp" align="center" width="30%">
</p>
<p align="center"><h1 align="center">FIREBASE-AUTH-DEMO</h1></p>
<p align="center">
	<em><code>Firebase Auth detailed usage</code></em>
</p>
<p align="center">
	<img src="https://img.shields.io/github/license/Rohit1024/firebase-auth-demo?style=default&logo=opensourceinitiative&logoColor=white&color=dd2c00" alt="license">
	<img src="https://img.shields.io/github/last-commit/Rohit1024/firebase-auth-demo?style=default&logo=git&logoColor=white&color=dd2c00" alt="last-commit">
	<img src="https://img.shields.io/github/languages/top/Rohit1024/firebase-auth-demo?style=default&color=dd2c00" alt="repo-top-language">
	<img src="https://img.shields.io/github/languages/count/Rohit1024/firebase-auth-demo?style=default&color=dd2c00" alt="repo-language-count">
</p>
<br>

---

##  Overview
- A complete demo of Firebase Authentication flows built with Next.js 15 (App Router), TypeScript, and shadcn/ui.

---

##  Tech Stack
- Framework: Next.js 15 (App Router)
- Authentication: Firebase Authentication
- Database/Storage: Firebase Storage (for profile photos)
- Language: TypeScript
- UI Components: shadcn/ui
- Styling: Tailwind CSS
- State Management: React Context (contexts/auth-provider.tsx)
- Form Validation: Zod (lib/validations/)
- Deployment: Firebase App Hosting
- Toasting/Notifications: Sonner
---

##  Project Structure

```sh
└── firebase-auth-demo/
    ├── Dockerfile
    ├── README.md
    ├── app
    │   ├── (auth)
    │   │   ├── _components
    │   │   │   ├── email-link-form.tsx
    │   │   │   ├── oauth-buttons.tsx
    │   │   │   └── password-form.tsx
    │   │   ├── forgot-password
    │   │   │   └── page.tsx
    │   │   ├── layout.tsx
    │   │   ├── sign-in
    │   │   │   └── page.tsx
    │   │   └── sign-up
    │   │       └── page.tsx
    │   ├── dashboard
    │   │   ├── _components
    │   │   │   ├── anonymous-warning.tsx
    │   │   │   ├── dashboard-header.tsx
    │   │   │   ├── email-verification-status.tsx
    │   │   │   ├── link-email-dialog.tsx
    │   │   │   ├── linked-accounts-section.tsx
    │   │   │   ├── provider-item.tsx
    │   │   │   └── user-info-card.tsx
    │   │   ├── layout.tsx
    │   │   ├── page.tsx
    │   │   └── profile
    │   │       ├── _components
    │   │       │   ├── change-password-dialog.tsx
    │   │       │   ├── delete-account-dialog.tsx
    │   │       │   ├── display-name-input.tsx
    │   │       │   ├── profile-form.tsx
    │   │       │   ├── profile-loading-skeleton.tsx
    │   │       │   ├── profile-photo-section.tsx
    │   │       │   └── security-settings.tsx
    │   │       └── page.tsx
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   └── providers.tsx
    ├── components
    │   ├── custom-toaster.tsx
    │   ├── icons
    │   │   ├── github-icon.tsx
    │   │   └── google-icon.tsx
    │   ├── theme-toggle.tsx
    │   └── ui
    │       ├── alert-dialog.tsx
    │       ├── avatar.tsx
    │       ├── button.tsx
    │       ├── card.tsx
    │       ├── dropdown-menu.tsx
    │       ├── form.tsx
    │       ├── input.tsx
    │       ├── label.tsx
    │       ├── separator.tsx
    │       ├── skeleton.tsx
    │       ├── sonner.tsx
    │       └── tabs.tsx
    ├── components.json
    ├── contexts
    │   ├── auth-provider.tsx
    │   └── theme-provider.tsx
    ├── eslint.config.mjs
    ├── hooks
    │   ├── us-mobile.ts
    │   ├── use-auth-mutations.ts
    │   └── use-profile-form.ts
    ├── lib
    │   ├── firebase.ts
    │   ├── utils.ts
    │   └── validations
    │       ├── account-linking.ts
    │       ├── auth.ts
    │       └── profile.ts
    ├── next.config.ts
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.mjs
    ├── public
    │   ├── file.svg
    │   ├── globe.svg
    │   ├── next.svg
    │   ├── vercel.svg
    │   └── window.svg
    ├── robots.txt
    └── tsconfig.json
```


###  Project Index
<details open>
	<summary><b><code>FIREBASE-AUTH-DEMO/</code></b></summary>
	<details> <!-- __root__ Submodule -->
		<summary><b>__root__</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/package-lock.json'>package-lock.json</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/next.config.ts'>next.config.ts</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/tsconfig.json'>tsconfig.json</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/eslint.config.mjs'>eslint.config.mjs</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/postcss.config.mjs'>postcss.config.mjs</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/package.json'>package.json</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components.json'>components.json</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/robots.txt'>robots.txt</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/Dockerfile'>Dockerfile</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- contexts Submodule -->
		<summary><b>contexts</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/contexts/auth-provider.tsx'>auth-provider.tsx</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/contexts/theme-provider.tsx'>theme-provider.tsx</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- lib Submodule -->
		<summary><b>lib</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/lib/firebase.ts'>firebase.ts</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/lib/utils.ts'>utils.ts</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			</table>
			<details>
				<summary><b>validations</b></summary>
				<blockquote>
					<table>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/lib/validations/account-linking.ts'>account-linking.ts</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/lib/validations/auth.ts'>auth.ts</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/lib/validations/profile.ts'>profile.ts</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					</table>
				</blockquote>
			</details>
		</blockquote>
	</details>
	<details> <!-- components Submodule -->
		<summary><b>components</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/theme-toggle.tsx'>theme-toggle.tsx</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/custom-toaster.tsx'>custom-toaster.tsx</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			</table>
			<details>
				<summary><b>icons</b></summary>
				<blockquote>
					<table>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/icons/github-icon.tsx'>github-icon.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/icons/google-icon.tsx'>google-icon.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					</table>
				</blockquote>
			</details>
			<details>
				<summary><b>ui</b></summary>
				<blockquote>
					<table>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/alert-dialog.tsx'>alert-dialog.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/label.tsx'>label.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/input.tsx'>input.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/separator.tsx'>separator.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/form.tsx'>form.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/button.tsx'>button.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/tabs.tsx'>tabs.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/skeleton.tsx'>skeleton.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/dropdown-menu.tsx'>dropdown-menu.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/avatar.tsx'>avatar.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/sonner.tsx'>sonner.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/components/ui/card.tsx'>card.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					</table>
				</blockquote>
			</details>
		</blockquote>
	</details>
	<details> <!-- hooks Submodule -->
		<summary><b>hooks</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/hooks/us-mobile.ts'>us-mobile.ts</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/hooks/use-auth-mutations.ts'>use-auth-mutations.ts</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/hooks/use-profile-form.ts'>use-profile-form.ts</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- app Submodule -->
		<summary><b>app</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/layout.tsx'>layout.tsx</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/globals.css'>globals.css</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/providers.tsx'>providers.tsx</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/page.tsx'>page.tsx</a></b></td>
				<td><code>❯ REPLACE-ME</code></td>
			</tr>
			</table>
			<details>
				<summary><b>(auth)</b></summary>
				<blockquote>
					<table>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/(auth)/layout.tsx'>layout.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					</table>
					<details>
						<summary><b>forgot-password</b></summary>
						<blockquote>
							<table>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/(auth)/forgot-password/page.tsx'>page.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							</table>
						</blockquote>
					</details>
					<details>
						<summary><b>sign-in</b></summary>
						<blockquote>
							<table>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/(auth)/sign-in/page.tsx'>page.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							</table>
						</blockquote>
					</details>
					<details>
						<summary><b>_components</b></summary>
						<blockquote>
							<table>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/(auth)/_components/oauth-buttons.tsx'>oauth-buttons.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/(auth)/_components/email-link-form.tsx'>email-link-form.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/(auth)/_components/password-form.tsx'>password-form.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							</table>
						</blockquote>
					</details>
					<details>
						<summary><b>sign-up</b></summary>
						<blockquote>
							<table>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/(auth)/sign-up/page.tsx'>page.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							</table>
						</blockquote>
					</details>
				</blockquote>
			</details>
			<details>
				<summary><b>dashboard</b></summary>
				<blockquote>
					<table>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/layout.tsx'>layout.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					<tr>
						<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/page.tsx'>page.tsx</a></b></td>
						<td><code>❯ REPLACE-ME</code></td>
					</tr>
					</table>
					<details>
						<summary><b>profile</b></summary>
						<blockquote>
							<table>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/profile/page.tsx'>page.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							</table>
							<details>
								<summary><b>_components</b></summary>
								<blockquote>
									<table>
									<tr>
										<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/profile/_components/profile-photo-section.tsx'>profile-photo-section.tsx</a></b></td>
										<td><code>❯ REPLACE-ME</code></td>
									</tr>
									<tr>
										<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/profile/_components/change-password-dialog.tsx'>change-password-dialog.tsx</a></b></td>
										<td><code>❯ REPLACE-ME</code></td>
									</tr>
									<tr>
										<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/profile/_components/profile-form.tsx'>profile-form.tsx</a></b></td>
										<td><code>❯ REPLACE-ME</code></td>
									</tr>
									<tr>
										<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/profile/_components/profile-loading-skeleton.tsx'>profile-loading-skeleton.tsx</a></b></td>
										<td><code>❯ REPLACE-ME</code></td>
									</tr>
									<tr>
										<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/profile/_components/delete-account-dialog.tsx'>delete-account-dialog.tsx</a></b></td>
										<td><code>❯ REPLACE-ME</code></td>
									</tr>
									<tr>
										<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/profile/_components/display-name-input.tsx'>display-name-input.tsx</a></b></td>
										<td><code>❯ REPLACE-ME</code></td>
									</tr>
									<tr>
										<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/profile/_components/security-settings.tsx'>security-settings.tsx</a></b></td>
										<td><code>❯ REPLACE-ME</code></td>
									</tr>
									</table>
								</blockquote>
							</details>
						</blockquote>
					</details>
					<details>
						<summary><b>_components</b></summary>
						<blockquote>
							<table>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/_components/dashboard-header.tsx'>dashboard-header.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/_components/provider-item.tsx'>provider-item.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/_components/linked-accounts-section.tsx'>linked-accounts-section.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/_components/anonymous-warning.tsx'>anonymous-warning.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/_components/user-info-card.tsx'>user-info-card.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/_components/email-verification-status.tsx'>email-verification-status.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							<tr>
								<td><b><a href='https://github.com/Rohit1024/firebase-auth-demo/blob/master/app/dashboard/_components/link-email-dialog.tsx'>link-email-dialog.tsx</a></b></td>
								<td><code>❯ REPLACE-ME</code></td>
							</tr>
							</table>
						</blockquote>
					</details>
				</blockquote>
			</details>
		</blockquote>
	</details>
</details>

---
