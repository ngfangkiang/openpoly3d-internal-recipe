// Asset: elf_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid (vinyl_chibi 4.2x)
// Features: pointed elf ears, assassin cowl/mask, bandolier knives, alchemy vial, flowing scarf, crossed back sheaths

export const meta = {
    id: 'elf_assassin',
    name: 'Elf Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'assassin', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadowleaf', options: ['shadowleaf', 'crimson_night', 'moonlight_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_cowl', options: ['assassin_cowl', 'masked_cowl', 'unhooded'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadowleaf', values: { colorway: 'shadowleaf', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Scout', values: { colorway: 'shadowleaf', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'unhooded', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Blade', values: { colorway: 'crimson_night', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'masked_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlight Stalker', values: { colorway: 'moonlight_silver', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'masked_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unhooded Duelist', values: { colorway: 'crimson_night', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'unhooded', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_shadow_dagger', 'elven_ammo_quiver', 'alchemical_poison_vial', 'elven_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadowleaf', 'crimson_night', 'moonlight_silver'], 'shadowleaf');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_cowl', 'masked_cowl', 'unhooded'], 'assassin_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadowleaf: { cloth: '#2A4D3E', leather: '#453024', metal: '#D4B062', darkMetal: '#3E4652', skin: '#F4CCB0', hair: '#DDD7C8', gem: '#38E88C' },
        crimson_night: { cloth: '#6E2434', leather: '#32282C', metal: '#D8A84E', darkMetal: '#393E47', skin: '#F1C5A8', hair: '#2B303B', gem: '#FF3B6B' },
        moonlight_silver: { cloth: '#2B3856', leather: '#383246', metal: '#BCCCE0', darkMetal: '#424A5A', skin: '#EED2BE', hair: '#C8D0E4', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadowleaf;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.218 * S,
        headRz: 0.202 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matCloth = makeMat('mat_elf_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_elf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDarkMetal = makeMat('mat_elf_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_elf_vial_glass', 'glass_clear', { color: '#C6F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_elf_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.cloth,
            primaryColor: pal.metal,
            accentColor: gemHex,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadowleaf;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_cloth) matByName.mat_elf_cloth.color.set(p.cloth);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_metal) matByName.mat_elf_metal.color.set(p.metal);
        if (matByName.mat_elf_dark_metal) matByName.mat_elf_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.25);
            setNightEmissive(matByName.mat_elf_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const vestMesh = markNamedPart(makeMesh('char_leather_vest', vestGeo, matLeather));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Diagonal cross-chest bandolier + 3 tucked throwing knives (Hero Asymmetry)
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.34, 0.006 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.42, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.23;
        const kY = L.torsoH * (0.82 - u * 0.56);
        const kAng = (0.30 - u * 0.62) * Math.PI;
        const kPos = torsoSpec.evalOuterSurfaceAt(kY, kAng, 0.016 * S);
        const knifeGrp = new THREE.Group();
        knifeGrp.name = `bandolier_knife_${i + 1}`;
        knifeGrp.position.set(kPos[0], kPos[1], kPos[2]);
        knifeGrp.rotation.set(0.15, kAng, -0.52);
        const hiltGeo = makeRoundedBox(0.014 * S, 0.046 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const hilt = makeMesh(`knife_hilt_${i + 1}`, hiltGeo, matDarkMetal);
        hilt.position.set(0, 0.024 * S, 0);
        knifeGrp.add(hilt);
        hiltGeo.dispose();
        const pommelGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const pommel = makeMesh(`knife_pommel_${i + 1}`, pommelGeo, matMetal);
        pommel.position.set(0, 0.050 * S, 0);
        knifeGrp.add(pommel);
        pommelGeo.dispose();
        const guardGeo = makeRoundedBox(0.028 * S, 0.010 * S, 0.016 * S, 0.003 * S, 2, 2.2);
        const guard = makeMesh(`knife_guard_${i + 1}`, guardGeo, matMetal);
        guard.position.set(0, 0.002 * S, 0);
        knifeGrp.add(guard);
        guardGeo.dispose();
        trunk.torsoPivot.add(knifeGrp);
    }

    // Left hip alchemy pouch + glowing poison vial (Asymmetric Focal)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, Math.PI * 0.52, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.092 * S, 0.076 * S, 0.014 * S, 2, 2.3);
    const pouch = makeMesh('hip_pouch_l', pouchGeo, matLeather);
    pouch.position.set(pouchPos[0] + 0.018 * S, 0.04 * S, pouchPos[2] - 0.01 * S);
    pouch.rotation.z = -0.14;
    trunk.hipsPivot.add(pouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.046 * S, 0.052 * S, pouchPos[2] - 0.01 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.34, 0.022 * S);
    const rVial = 0.022 * S;
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [rVial * 0.85, 0], [rVial, 0.014 * S], [rVial, 0.048 * S],
        [rVial * 0.48, 0.062 * S], [rVial * 0.54, 0.078 * S], [0, 0.078 * S]
    ], 12);
    const vialGlass = makeMesh('hip_vial_glass', vialGlassGeo, matGlass, false);
    vialGlass.position.set(vialPos[0] + 0.008 * S, 0.015 * S, vialPos[2] + 0.008 * S);
    vialGlass.rotation.z = -0.18;
    trunk.hipsPivot.add(vialGlass);
    vialGlassGeo.dispose();

    const vialLiqGeo = makeLatheProfile([
        [0, 0.005 * S], [rVial * 0.78, 0.005 * S], [rVial * 0.82, 0.038 * S], [0, 0.038 * S]
    ], 10);
    const vialLiq = makeMesh('hip_vial_liquid', vialLiqGeo, matGem, false);
    vialLiq.position.copy(vialGlass.position);
    vialLiq.rotation.copy(vialGlass.rotation);
    trunk.hipsPivot.add(vialLiq);
    vialLiqGeo.dispose();

    const vialCorkGeo = new THREE.CylinderGeometry(rVial * 0.42, rVial * 0.36, 0.018 * S, 8);
    const vialCork = makeMesh('hip_vial_cork', vialCorkGeo, matLeather);
    vialCork.position.set(vialGlass.position.x + 0.014 * S, vialGlass.position.y + 0.082 * S, vialGlass.position.z);
    vialCork.rotation.copy(vialGlass.rotation);
    trunk.hipsPivot.add(vialCork);
    vialCorkGeo.dispose();

    // Rear waist split leather tail-guard & crossed twin-dagger sheaths (Back-View Focal Anchor)
    const rearGuardGeo = makeCurvedPatch(0.18 * S, 0.16 * S, 0.016 * S, 3.2 / Math.max(0.05, 0.18 * S), 0.5 / Math.max(0.05, 0.16 * S), { oval: 0.35 });
    const rearGuard = makeMesh('rear_waist_guard', rearGuardGeo, matCloth);
    rearGuard.position.set(0, -0.02 * S, -(Math.max(hipSlice.rz, 0.10 * S) + 0.024 * S));
    rearGuard.rotation.set(0.18, Math.PI, 0);
    trunk.hipsPivot.add(rearGuard);
    rearGuardGeo.dispose();

    const backBaseZ = -(L.torsoD * 0.5 + 0.034 * S);
    for (const sgn of [-1, 1]) {
        const sheathGrp = new THREE.Group();
        sheathGrp.name = `back_sheath_${sgn > 0 ? 'l' : 'r'}`;
        sheathGrp.position.set(sgn * 0.035 * S, trunk.toUpperTorsoY(L.torsoH * 0.52), backBaseZ - (sgn > 0 ? 0.008 * S : 0));
        sheathGrp.rotation.set(0.08, 0, sgn * 0.62);
        const bodyGeo = makeRoundedBox(0.042 * S, 0.34 * S, 0.020 * S, 0.007 * S, 2, 2.2, 0.72);
        sheathGrp.add(makeMesh(`sheath_body_${sgn > 0 ? 'l' : 'r'}`, bodyGeo, matLeather));
        bodyGeo.dispose();
        const chapeGeo = makeRoundedBox(0.038 * S, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.3, 0.65);
        const chape = makeMesh(`sheath_chape_${sgn > 0 ? 'l' : 'r'}`, chapeGeo, matMetal);
        chape.position.set(0, -0.155 * S, 0);
        sheathGrp.add(chape);
        chapeGeo.dispose();
        const throatGeo = makeRoundedBox(0.050 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4);
        const throat = makeMesh(`sheath_throat_${sgn > 0 ? 'l' : 'r'}`, throatGeo, matMetal);
        throat.position.set(0, 0.155 * S, 0);
        sheathGrp.add(throat);
        throatGeo.dispose();
        trunk.upperTorsoHost.add(sheathGrp);
    }

    const backMedallionGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.016 * S, 16);
    const backMedallion = makeMesh('back_crest_medallion', backMedallionGeo, matMetal);
    backMedallion.rotation.x = Math.PI * 0.5;
    backMedallion.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.52), backBaseZ - 0.022 * S);
    trunk.upperTorsoHost.add(backMedallion);
    backMedallionGeo.dispose();
    mountSurfaceDecal('back_crest_decal', backMedallion, matCrestDecal, [0.072 * S, 0.072 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Neck bridge + sculpted collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        if (headgearStyle !== 'masked_cowl') {
            const blushGeo = new THREE.SphereGeometry(0.028 * L.headH, 10, 8);
            blushGeo.scale(1.35, 0.72, 0.45);
            const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
            snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
            blushGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: headgearStyle === 'masked_cowl' ? 'none' : roleProfile.mouthStyle
    });

    // Articulated Pointed Elf Ears + Asymmetric Left Ear Cuff
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -6, -0.018 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.048 * S, 0.012 * S, -0.018 * S],
            [sgn * 0.105 * S, 0.036 * S, -0.048 * S],
            [sgn * 0.142 * S, 0.056 * S, -0.070 * S]
        ], [0.024 * S, 0.020 * S, 0.012 * S, 0.003 * S], 10, 8, { profile: 'blade_lock', aspect: 1.55, normalHint: [0, 1, 0] });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();
        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12);
            const cuff = makeMesh('elf_ear_cuff_l', cuffGeo, matMetal);
            cuff.position.set(0.068 * S, 0.020 * S, -0.028 * S);
            cuff.rotation.set(0.2, 0.85, 0.35);
            earPivot.add(cuff);
            cuffGeo.dispose();
        }
    }

    // Hair + Hood + Stealth Mask
    if (headgearStyle === 'unhooded') {
        const hair = buildStylizedHairstyle(L.headH, 'ponytail', matHair, { hasAhoge: true, claspMat: matMetal });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else {
        const hairUnder = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 52, browPeak: 0.028 * S, browOverhang: 0.032 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('assassin_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const browPin = makeMesh('hood_brow_clasp', browPinGeo, matMetal);
        browPin.position.set(0, L.headH * 0.84, L.headRz * 1.18);
        browPin.rotation.set(-0.22, 0, Math.PI * 0.25);
        trunk.headPivot.add(browPin);
        browPinGeo.dispose();
    }

    if (headgearStyle === 'masked_cowl') {
        const maskW = 0.23 * S;
        const maskH = 0.145 * S;
        const maskGeo = makeCurvedPatch(maskW, maskH, 0.014 * S, 3.6 / Math.max(0.05, maskW), 1.2 / Math.max(0.05, maskH), { oval: 0.45 });
        const maskMesh = markNamedPart(makeMesh('assassin_face_mask', maskGeo, matCloth));
        maskMesh.position.set(0, L.headH * 0.30, L.headRz * 0.99);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        for (const sgn of [-1, 1]) {
            const studGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 8);
            const stud = makeMesh(`mask_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matMetal);
            stud.rotation.x = Math.PI * 0.5;
            stud.position.set(sgn * 0.072 * S, L.headH * 0.29, L.headRz * 0.96);
            trunk.headPivot.add(stud);
            studGeo.dispose();
        }
    }

    // Skinned Arms, Bracers, Hidden-Blade Guards, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bladeGuardGeo = makeRoundedBox(0.022 * S, 0.13 * S, 0.032 * S, 0.006 * S, 2, 2.3);
        const bladeGuard = makeMesh(`forearm_blade_guard_${side}`, bladeGuardGeo, matDarkMetal);
        bladeGuard.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.50, 0);
        arm.lowerAttachFrame.add(bladeGuard);
        bladeGuardGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.125 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subW = pW * 0.82;
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(subW, 0.095 * S, 0.016 * S, 2.6 / Math.max(0.05, subW), 1.4 / Math.max(0.05, 0.095 * S), { oval: 0.65 }), 0.12);
                const subMesh = makeMesh(`pauldron_tier2_${side}`, subGeo, matDarkMetal);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.56), -0.022 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();

                const pGemGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.32), 0.036 * S, 0.022 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // Skinned Legs (Agile Relaxed Limits), Knee Guards, Thigh Holster & Stylized Boots
    let rightLegUpperBone = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.082 * S, 0.016 * S, 3.0 / Math.max(0.05, 0.072 * S), 1.8 / Math.max(0.05, 0.082 * S), { oval: 0.7 }), 0.10);
        const knee = makeMesh(`knee_guard_${side}`, kneeGeo, matDarkMetal);
        knee.position.set(0, -0.012 * S, 0.052 * S);
        leg.lowerAttachFrame.add(knee);
        kneeGeo.dispose();

        if (side === 'r') {
            rightLegUpperBone = leg.upperBone;
            const strapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.58, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapGeo, matLeather));
            strapGeo.dispose();
            const holsterGeo = makeRoundedBox(0.028 * S, 0.10 * S, 0.044 * S, 0.007 * S, 2, 2.2);
            const holster = makeMesh('thigh_holster_sheath_r', holsterGeo, matDarkMetal);
            holster.position.set(-0.072 * S, -L.upperLegLen * 0.48, 0.008 * S);
            leg.upperAttachFrame.add(holster);
            holsterGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkMetal, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Flowing Assassin Scarf (called AFTER tunic/vest/belt shells)
    buildHumanoidScarf(torsoSpec, trunk, matCloth, {
        scale: S, side: 'l', tasselMat: matMetal, tailLen: 0.44 * S, tailFlareZ: -0.09 * S
    });

    // Mandatory + Role-Specific Semantic Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -(L.torsoD * 0.56)], [0, Math.PI, -0.35], {
        accepts: ['ammo_quiver']
    });
    if (rightLegUpperBone) {
        addSocket('thigh_holster_r', rightLegUpperBone, [-0.085 * S, -L.upperLegLen * 0.48, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_elf_assassin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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