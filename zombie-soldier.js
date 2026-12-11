// Asset: zombie_soldier | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi tactical undead trooper with conformed flak vest, combat helmet/goggles, bandolier & rucksack.

export const meta = {
    id: 'zombie_soldier',
    name: 'Zombie Soldier',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'zombie', 'soldier', 'undead', 'military', 'post_apocalyptic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_rot', options: ['olive_rot', 'urban_plague', 'biohazard_unit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'combat_helm', options: ['combat_helm', 'goggle_helm', 'bare_rot'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Rot Trooper', values: { colorway: 'olive_rot', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'combat_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Rotting Scout', values: { colorway: 'olive_rot', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_rot', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Plague Grunt', values: { colorway: 'urban_plague', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'goggle_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Biohazard Night Unit', values: { colorway: 'biohazard_unit', accentColor: '#76FF03', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'goggle_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Urban Corpse', values: { colorway: 'urban_plague', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'combat_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_rifle', 'biohazard_ammo_crate', 'military_barricade_wall', 'abandoned_humvee_wreck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, makeHelmetVisor,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_rot', 'urban_plague', 'biohazard_unit'], 'olive_rot');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.24, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['combat_helm', 'goggle_helm', 'bare_rot'], 'combat_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        olive_rot: {
            skin: '#8FA37E', uniform: '#4B5842', armor: '#3A4336', leather: '#4B3626',
            metal: '#5A616A', sole: '#262A30', hair: '#2B302C', bio: '#76FF03'
        },
        urban_plague: {
            skin: '#94A198', uniform: '#464E59', armor: '#323842', leather: '#3B2D24',
            metal: '#6A727D', sole: '#20242A', hair: '#262A34', bio: '#FF9E2C'
        },
        biohazard_unit: {
            skin: '#869E82', uniform: '#3D4B44', armor: '#B89B3C', leather: '#352B23',
            metal: '#4E555E', sole: '#1E2228', hair: '#232826', bio: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.olive_rot;
    const bioHex = resolveHex(accentColor, pal.bio);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        packW: 0.22 * S, packH: 0.25 * S, packD: 0.11 * S
    });

    const matSkin = makeMat('mat_zombie_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, aoMode: 'cool' });
    const matUniform = makeMat('mat_uniform_cloth', 'cloth_accent', { color: pal.uniform, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_tactical_armor', 'primary_surface', { color: pal.armor, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines' });
    const matLeather = makeMat('mat_tactical_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_gunmetal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matSole = makeMat('mat_boot_sole', 'stone_mineral', { color: pal.sole, roughness: 0.90, metalness: 0.02, microKind: 'rubber' });
    const matHair = makeMat('mat_zombie_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBio = makeMat('mat_bio_glow', 'emissive_core', {
        color: bioHex, roughness: 0.12, metalness: 0.10,
        emissive: bioHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: bioHex, dayEmissiveIntensity: 0.28,
        nightEmissive: bioHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matInsigniaDecal = makeCanvasDecal('decal_unit_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232822';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = bioHex;
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.arc(w * 0.5 + Math.cos(a) * w * 0.14, h * 0.5 + Math.sin(a) * h * 0.14, w * 0.13, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#232822';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E6DFC8';
        ctx.font = `bold ${Math.round(w * 0.13)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('Z-09', w * 0.5, h * 0.84, w * 0.6);
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_rot;
        const b = rHex(applied.accentColor, p.bio);
        if (matByName.mat_zombie_skin) matByName.mat_zombie_skin.color.set(p.skin);
        if (matByName.mat_uniform_cloth) matByName.mat_uniform_cloth.color.set(p.uniform);
        if (matByName.mat_tactical_armor) matByName.mat_tactical_armor.color.set(p.armor);
        if (matByName.mat_tactical_leather) matByName.mat_tactical_leather.color.set(p.leather);
        if (matByName.mat_gunmetal) matByName.mat_gunmetal.color.set(p.metal);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(b);
            setDayEmissive(matByName.mat_bio_glow, b, 0.28);
            setNightEmissive(matByName.mat_bio_glow, b, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUniform);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.020 * S, openFrontDeg: 22
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tactical_jacket', jacketGeo, matUniform)));
    jacketGeo.dispose();

    const flakVestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const flakVest = markNamedPart(makeMesh('flak_vest', flakVestGeo, matArmor));
    flakVest.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(flakVest);
    flakVestGeo.dispose();

    mountSurfaceDecal('chest_insignia', flakVest, matInsigniaDecal, [0.092 * S, 0.092 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, 0.02 * S], parent: trunk.upperTorsoHost
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('utility_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const beltBuckle = makeMesh('belt_buckle', buckleGeo, matMetal);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);
    buckleGeo.dispose();

    const pouchAngles = [-0.46, 0.46, -0.92];
    const pouchNames = ['ammo_pouch_r', 'ammo_pouch_l', 'ammo_pouch_side'];
    for (let i = 0; i < pouchAngles.length; i++) {
        const ang = pouchAngles[i];
        const pPos = torsoSpec.evalOuterSurfaceAt(0.125 * S, ang, 0.006 * S);
        const pGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.4);
        const pMesh = makeMesh(pouchNames[i], pGeo, matLeather);
        pMesh.position.set(pPos[0], pPos[1], pPos[2]);
        pMesh.rotation.y = ang;
        trunk.torsoPivot.add(pMesh);
        pGeo.dispose();

        const flapGeo = makeRoundedBox(0.058 * S, 0.022 * S, 0.040 * S, 0.006 * S, 2, 2.4);
        const flap = makeMesh(`${pouchNames[i]}_flap`, flapGeo, matArmor);
        flap.position.set(0, 0.028 * S, 0.004 * S);
        pMesh.add(flap);
        flapGeo.dispose();
    }

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.40, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.45, 0.12 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const canteenPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.42, 0.016 * S);
    const canteenGeo = makeRoundedBox(0.052 * S, 0.092 * S, 0.072 * S, 0.018 * S, 2, 2.5);
    const canteen = makeMesh('hip_canteen_r', canteenGeo, matArmor);
    canteen.position.set(canteenPos[0], canteenPos[1], canteenPos[2]);
    canteen.rotation.set(0, -1.42, 0.08);
    trunk.torsoPivot.add(canteen);
    canteenGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const canteenCap = makeMesh('hip_canteen_cap', capGeo, matMetal);
    canteenCap.position.set(0, 0.044 * S, 0);
    canteen.add(canteenCap);
    capGeo.dispose();

    const grenadePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.38, 0.014 * S);
    const grenadeGeo = makeLatheProfile([
        [0, -0.034 * S], [0.022 * S, -0.026 * S], [0.028 * S, 0],
        [0.022 * S, 0.026 * S], [0.012 * S, 0.034 * S], [0.012 * S, 0.046 * S], [0, 0.046 * S]
    ], 12);
    const grenade = makeMesh('hip_grenade_l', grenadeGeo, matUniform);
    grenade.position.set(grenadePos[0], grenadePos[1], grenadePos[2]);
    grenade.rotation.set(0, 1.38, -0.10);
    trunk.torsoPivot.add(grenade);
    grenadeGeo.dispose();

    const packZ = -(L.torsoD * 0.5 + L.packD * 0.42);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.026 * S, 2, 2.4);
    const packBody = markNamedPart(makeMesh('back_rucksack', packBodyGeo, matArmor));
    packBody.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    const packLidGeo = makeRoundedBox(L.packW * 1.04, 0.062 * S, L.packD * 1.06, 0.018 * S, 2, 2.4);
    const packLid = makeMesh('back_rucksack_lid', packLidGeo, matUniform);
    packLid.position.set(0, L.packH * 0.42, -0.004 * S);
    packBody.add(packLid);
    packLidGeo.dispose();

    const bedrollGeo = makeLatheProfile([
        [0, -L.packW * 0.54], [0.036 * S, -L.packW * 0.52], [0.038 * S, 0],
        [0.036 * S, L.packW * 0.52], [0, L.packW * 0.54]
    ], 12);
    const bedroll = makeMesh('back_bedroll', bedrollGeo, matLeather);
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, L.packH * 0.58, 0.006 * S);
    packBody.add(bedroll);
    bedrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pBuckleGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const pBuckle = makeMesh(`back_pack_buckle_${sgn > 0 ? 'l' : 'r'}`, pBuckleGeo, matMetal);
        pBuckle.position.set(sgn * L.packW * 0.28, L.packH * 0.14, -L.packD * 0.50);
        packBody.add(pBuckle);
        pBuckleGeo.dispose();
    }

    const rCanister = 0.026 * S;
    const bioVialGeo = makeLatheProfile([
        [0, -0.075 * S], [rCanister, -0.070 * S], [rCanister, 0.070 * S], [0, 0.075 * S]
    ], 12);
    const bioVial = markNamedPart(makeMesh('back_bio_canister', bioVialGeo, matBio));
    bioVial.position.set(-L.packW * 0.54, -0.01 * S, -0.006 * S);
    packBody.add(bioVial);
    bioVialGeo.dispose();

    for (const endSgn of [-1, 1]) {
        const capEndGeo = makeLatheProfile([
            [0, -0.014 * S], [rCanister * 1.18, -0.014 * S], [rCanister * 1.18, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const capEnd = makeMesh(`back_bio_cap_${endSgn > 0 ? 'top' : 'bot'}`, capEndGeo, matMetal);
        capEnd.position.set(0, endSgn * 0.068 * S, 0);
        bioVial.add(capEnd);
        capEndGeo.dispose();
    }

    const whipGeo = makeTaperedTube([
        [L.packW * 0.40, L.packH * 0.35, 0],
        [L.packW * 0.44, L.packH * 0.95, -0.02 * S],
        [L.packW * 0.52, L.packH * 1.48, -0.05 * S]
    ], [0.009 * S, 0.006 * S, 0.004 * S], 10, 6);
    packBody.add(makeMesh('back_radio_whip', whipGeo, matMetal));
    whipGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.076 * S, 0.008 * S], [0.082 * S, 0.036 * S],
        [0.072 * S, 0.042 * S], [0.060 * S, 0.036 * S], [0.060 * S, 0]
    ], 16);
    const neckCollar = makeMesh('uniform_collar', collarGeo, matUniform);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const dogtagPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.18, 0.004 * S);
    const dogtagGeo = makeRoundedBox(0.024 * S, 0.038 * S, 0.006 * S, 0.004 * S, 2, 2.4);
    const dogtag = makeMesh('soldier_dogtag', dogtagGeo, matMetal);
    dogtag.position.set(dogtagPos[0], trunk.toUpperTorsoY(dogtagPos[1]), dogtagPos[2]);
    dogtag.rotation.set(0, 0.18, -0.14);
    trunk.upperTorsoHost.add(dogtag);
    dogtagGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: bioHex, scleraColor: '#D6DEC2', pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'sculpted_cavity',
        roleHint: roleProfile.roleTrack
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'bare_rot'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'combat_helm' || headgearStyle === 'goggle_helm') {
        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 56,
            browOverhang: 0.016 * S, napeFlare: 0.014 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const bandGeo = makeLatheProfile([
            [L.headRx * 1.11, -0.012 * S], [L.headRx * 1.15, -0.012 * S],
            [L.headRx * 1.15, 0.012 * S], [L.headRx * 1.11, 0.012 * S], [L.headRx * 1.11, -0.012 * S]
        ], 20, [1.0, 1.0, 0.94]);
        const helmBand = makeMesh('helmet_band', bandGeo, matLeather);
        helmBand.position.set(0, L.headH * 0.62, -0.008 * S);
        trunk.headPivot.add(helmBand);
        bandGeo.dispose();

        const cardGeo = makeRoundedBox(0.012 * S, 0.054 * S, 0.042 * S, 0.003 * S, 2, 2.4);
        const helmCard = makeMesh('helmet_tactical_card', cardGeo, matMetal);
        helmCard.position.set(L.headRx * 1.14, L.headH * 0.64, 0.02 * S);
        helmCard.rotation.set(0.08, 0, -0.18);
        trunk.headPivot.add(helmCard);
        cardGeo.dispose();

        if (headgearStyle === 'goggle_helm') {
            const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
            const visorMesh = markNamedPart(makeMesh('helmet_goggles', visorGeo, matBio));
            visorMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(visorMesh);
            visorGeo.dispose();
        }
    } else {
        const earPodGeo = makeRoundedBox(0.032 * S, 0.068 * S, 0.056 * S, 0.012 * S, 2, 2.4);
        const earPod = makeMesh('tactical_earpiece_l', earPodGeo, matArmor);
        earPod.position.set(L.headRx * 1.02, L.headH * 0.44, 0);
        trunk.headPivot.add(earPod);
        earPodGeo.dispose();

        const micGeo = makeTaperedTube([
            [L.headRx * 1.02, L.headH * 0.40, 0.01 * S],
            [L.headRx * 0.88, L.headH * 0.34, 0.14 * S],
            [L.headRx * 0.38, L.headH * 0.31, 0.21 * S]
        ], [0.007 * S, 0.006 * S, 0.008 * S], 10, 6);
        trunk.headPivot.add(makeMesh('tactical_mic_boom', micGeo, matMetal));
        micGeo.dispose();
    }

    const armorLimitScale = pauldronsTier >= 3 ? 0.78 : 1.0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUniform, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, side === 'l' ? matArmor : matLeather));
        cuffGeo.dispose();

        if (side === 'l') {
            const commGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.4);
            const commUnit = makeMesh('wrist_comm_l', commGeo, matMetal);
            commUnit.position.set(0.050 * S, -L.lowerArmLen * 0.48, 0.012 * S);
            arm.lowerAttachFrame.add(commUnit);
            commGeo.dispose();

            const commLensGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.012 * S, 0.003 * S, 2, 2.4);
            const commLens = makeMesh('wrist_comm_glow', commLensGeo, matBio);
            commLens.position.set(0.014 * S, 0, 0);
            commUnit.add(commLens);
            commLensGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const rimGeo = makeRoundedBox(pW * 0.76, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.4);
                const rim = makeMesh(`pauldron_trim_${side}`, rimGeo, matMetal);
                rim.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
                rim.rotation.z = -sgn * 0.36;
                pPivot.add(rim);
                rimGeo.dispose();
            }
        }
    }

    let legRightUpperBone = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUniform, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: {
                x: [Math.round(-36 * armorLimitScale), Math.round(36 * armorLimitScale)],
                y: [-18, 18],
                z: side === 'l' ? [-10, 26] : [-26, 10]
            }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') legRightUpperBone = leg.upperBone;

        const thighPouchGeo = makeRoundedBox(0.036 * S, 0.088 * S, 0.068 * S, 0.010 * S, 2, 2.4);
        const thighPouch = makeMesh(`thigh_rig_${side}`, thighPouchGeo, side === 'r' ? matLeather : matUniform);
        thighPouch.position.set(sgn * 0.068 * S, -L.upperLegLen * 0.45, 0.006 * S);
        leg.upperAttachFrame.add(thighPouch);
        thighPouchGeo.dispose();

        const kneeGeo = makeCurvedPatch(0.078 * S, 0.082 * S, 0.020 * S, 8.0, 4.0, { oval: 0.65 });
        const kneePad = makeMesh(`kneepad_${side}`, kneeGeo, matArmor);
        kneePad.position.set(0, -0.028 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (legRightUpperBone) {
        addSocket('thigh_holster_r', legRightUpperBone, [-0.082 * S, -L.upperLegLen * 0.45, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee', 'weapon_ranged']
        });
    }

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}