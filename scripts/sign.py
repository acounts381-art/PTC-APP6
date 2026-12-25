import os, re, shutil
# Har build ek hi signing key se sign hoti hai, taake nayi APK purani app ke upar install ho
# aur app ka data (outlet list, DR list, bills) khatam na ho.
shutil.copy('signing/drbills.keystore', 'android/app/drbills.keystore')
p = 'android/app/build.gradle'
s = open(p).read()
block = '''signingConfigs {
        debug {
            storeFile file("drbills.keystore")
            storePassword "drbills123"
            keyAlias "drbills"
            keyPassword "drbills123"
        }
    }
    buildTypes {'''
assert 'buildTypes {' in s
s = s.replace('buildTypes {', block, 1)
run = os.environ.get('GITHUB_RUN_NUMBER', '1')
s = re.sub(r'versionCode\s+\d+', 'versionCode ' + run, s, count=1)
open(p, 'w').write(s)
print('signing + versionCode', run, 'done')
