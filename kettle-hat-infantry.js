// Asset: kettle_hat_infantry | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi medieval kettle-hat foot soldier with layered gambeson/surcoat/breastplate,
// articulated pauldrons, cross-chest bandolier, hip watch-lantern, field pack bedroll, and 11/15-bone hybrid rig.

export const meta = {
    id: 'kettle_hat_infantry',
    name: 'Kettle Hat Infantry',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'medieval', 'infantry', 'knight', 'soldier', 'kettle_hat', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_garrison', options: ['royal_garrison', 'crimson_vanguard', 'iron_watch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'kettle_brim', options: ['kettle_brim', 'kettle_plumed', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Garrison', values: { colorway: 'royal_garrison', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'kettle_brim', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Levy', values: { colorway: 'iron_watch', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vanguard Captain', values: { colorway: 'crimson_vanguard', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'kettle_plumed', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Watch', values: { colorway: 'iron_watch', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'kettle_plumed', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Halberdier', values: { colorway: 'crimson_vanguard', accentColor: '#D4A24C', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'kettle_brim', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['kettle_hat_halberd', 'infantry_heater_shield', 'medieval_camp_tent', 'stone_garrison_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal, snapToSurface,
        mountPivotAtLocal, registerJoint, registerStyleUpdater,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_garrison', 'crimson_vanguard', 'iron_watch'], 'royal_garrison');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['kettle_brim', 'kettle_plumed', 'bare_head'], 'kettle_brim');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_garrison: {
            surcoat: '#2F6FD6', gambeson: '#D8CCB8', steel: '#B8C4D0', brass: '#D4A24C',
            leather: '#5A3A22', skin: '#F4C6A8', hair: '#3B2820', plume: '#C93B4B', glow: '#FF9E2C', eye: '#3B6EA5'
        },
        crimson_vanguard: {
            surcoat: '#C93B4B', gambeson: '#CFC4B0', steel: '#8B95A3', brass: '#DFB054',
            leather: '#4B2E1B', skin: '#F2C1A0', hair: '#262A34', plume: '#FFF6E5', glow: '#FF9E2C', eye: '#8C4A2F'
        },
        iron_watch: {
            surcoat: '#3B8C5A', gambeson: '#C6BFA8', steel: '#7A8594', brass: '#C89B45',
            leather: '#463222', skin: '#ECC0A2', hair: '#2E2620', plume: '#E6B84C', glow: '#FF9E2C', eye: '#3B7A57'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_garrison;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.452 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rBedroll: 0.052 * S,
        rLantern: 0.032 * S,
        rCanteen: 0.038 * S
    });

    const matSkin = makeMat('mat_inf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matGambeson = makeMat('mat_inf_gambeson', 'primary_surface', { color: pal.gambeson, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matSurcoat = makeMat('mat_inf_surcoat', 'cloth_accent', { color: pal.surcoat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPlume = makeMat('mat_inf_plume', 'cloth_accent', { color: pal.plume, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_inf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_inf_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_inf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_inf_hair', 'secondary_trim', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matWood = makeMat('mat_inf_wood', 'wood_natural', { color: '#8A5A34', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matBlush = makeMat('mat_inf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlass = makeMat('mat_inf_glass', 'glass_clear', { color: '#E8F4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_inf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_inf_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.surcoat, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
    }, { size: 256, roughness: 0.55, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_garrison;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_inf_surcoat) matByName.mat_inf_surcoat.color.set(p.surcoat);
        if (matByName.mat_inf_gambeson) matByName.mat_inf_gambeson.color.set(p.gambeson);
        if (matByName.mat_inf_steel) matByName.mat_inf_steel.color.set(p.steel);
        if (matByName.mat_inf_brass) matByName.mat_inf_brass.color.set(p.brass);
        if (matByName.mat_inf_leather) matByName.mat_inf_leather.color.set(p.leather);
        if (matByName.mat_inf_plume) matByName.mat_inf_plume.color.set(p.plume);
        if (matByName.mat_inf_glow) {
            matByName.mat_inf_glow.color.set(g);
            setDayEmissive(matByName.mat_inf_glow, g, 0.20);
            setNightEmissive(matByName.mat_inf_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Layered Torso (<= 3 conformed shells: surcoat, breastplate, waist belt)
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matGambeson);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matGambeson));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S });
    const surcoatMesh = markNamedPart(makeMesh('char_surcoat', surcoatGeo, matSurcoat));
    trunk.torsoPivot.add(surcoatMesh);
    surcoatGeo.dispose();

    const chestPlateGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S }),
        0.10
    );
    const chestPlate = markNamedPart(makeMesh('char_breastplate', chestPlateGeo, matSteel));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    mountSurfaceDecal('chest_heraldry_decal', chestPlate, matHeraldry, [0.13 * S, 0.14 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.01 * S]
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.056 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.026 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4), matGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);

    for (const [idx, angDeg] of [-52, 52, -135, 135].entries()) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.095 * S, (angDeg * Math.PI) / 180, 0.004 * S);
        const stud = makeMesh(`belt_stud_${idx}`, new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.012 * S, 8), matBrass, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        stud.rotation.set(Math.PI * 0.5, 0, (-angDeg * Math.PI) / 180);
        trunk.torsoPivot.add(stud);
    }

    // Sculpted Steel Gorget Collar around Neck
    const gorgetPts = [
        [0.062 * S, 0], [0.105 * S, 0.004 * S], [0.112 * S, 0.018 * S],
        [0.092 * S, 0.044 * S], [0.072 * S, 0.056 * S], [0.062 * S, 0.048 * S], [0.062 * S, 0]
    ];
    const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile(gorgetPts, 20), 0.10);
    const gorgetMesh = markNamedPart(makeMesh('gorget_collar', gorgetGeo, matSteel));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const gorgetRivet = makeMesh('gorget_clasp', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 8), matBrass, false);
    gorgetRivet.rotation.x = Math.PI * 0.5;
    gorgetRivet.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0.104 * S);
    trunk.upperTorsoHost.add(gorgetRivet);

    // Waist Tabard Flaps & Articulated-Look Thigh Tassets
    for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
        const tabGeo = makeCurvedPatch(0.16 * S * buildWidth, 0.22 * S, 0.018 * S, 2.2, 0.4, { oval: 0.18 });
        const tab = makeMesh(`tabard_${tag}`, tabGeo, matSurcoat);
        tab.position.set(0, -0.05 * S, zSgn * (pelvisD * 0.5 + 0.016 * S));
        if (zSgn < 0) tab.rotation.y = Math.PI;
        trunk.hipsPivot.add(tab);
        tabGeo.dispose();
    }
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tasGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.135 * S, 0.018 * S, 2.8, 1.0, { oval: 0.35 }), 0.10);
        const tas = makeMesh(`tasset_${side}`, tasGeo, matSteel);
        tas.position.set(sgn * (pelvisW * 0.46 + 0.014 * S), -0.015 * S, 0.025 * S);
        tas.rotation.set(0.08, sgn * 1.18, -sgn * 0.12);
        trunk.hipsPivot.add(tas);
        tasGeo.dispose();

        const tRivet = makeMesh(`tasset_rivet_${side}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8), matBrass, false);
        tRivet.position.set(sgn * (pelvisW * 0.46 + 0.024 * S), 0.015 * S, 0.032 * S);
        tRivet.rotation.z = Math.PI * 0.5;
        trunk.hipsPivot.add(tRivet);
    }

    // Hero Asymmetry #1: Cross-Chest Leather Bandolier + Right-Hip Ration Pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.52, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.25, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const bandBucklePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, -0.18, 0.016 * S);
    const bandBuckle = makeMesh('bandolier_buckle', makeRoundedBox(0.036 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass, false);
    bandBuckle.position.set(bandBucklePos[0], bandBucklePos[1], bandBucklePos[2]);
    bandBuckle.rotation.set(0, -0.18, 0.48);
    trunk.torsoPivot.add(bandBuckle);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.48, 0.026 * S);
    const pouchBody = markNamedPart(makeMesh('hip_pouch_r', makeRoundedBox(0.068 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.4), matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchBody);
    const pouchFlap = makeMesh('hip_pouch_flap_r', makeRoundedBox(0.076 * S, 0.042 * S, 0.094 * S, 0.012 * S, 2, 2.4), matLeather);
    pouchFlap.position.set(pouchPos[0] - 0.006 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.016 * S, 0.024 * S, 0.020 * S, 0.005 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.040 * S, pouchPos[1] + 0.002 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    // Hero Asymmetry #2: Hanging Brass Watch-Lantern on Left Hip (Localized Night Glow)
    const lanPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.48, 0.030 * S);
    const lanHook = makeMesh('lantern_hook_l', makeRoundedBox(0.022 * S, 0.046 * S, 0.020 * S, 0.006 * S, 2, 2.4), matBrass, false);
    lanHook.position.set(lanPos[0], lanPos[1] + 0.016 * S, lanPos[2] + 0.018 * S);
    trunk.torsoPivot.add(lanHook);

    const lanCapGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.72, 0.024 * S], [0, 0.032 * S]], 12);
    const lanCap = markNamedPart(makeMesh('lantern_cap_l', lanCapGeo, matBrass));
    lanCap.position.set(lanPos[0] + 0.010 * S, lanPos[1] - 0.024 * S, lanPos[2] + 0.018 * S);
    trunk.torsoPivot.add(lanCap);
    lanCapGeo.dispose();

    const lanCore = makeMesh('lantern_core_l', new THREE.CylinderGeometry(L.rLantern * 0.48, L.rLantern * 0.42, 0.046 * S, 10), matGlow, false);
    lanCore.position.set(lanPos[0] + 0.010 * S, lanPos[1] - 0.048 * S, lanPos[2] + 0.018 * S);
    trunk.torsoPivot.add(lanCore);

    const lanGlass = makeMesh('lantern_glass_l', new THREE.CylinderGeometry(L.rLantern * 0.88, L.rLantern * 0.80, 0.056 * S, 12), matGlass, false);
    lanGlass.position.set(lanPos[0] + 0.010 * S, lanPos[1] - 0.048 * S, lanPos[2] + 0.018 * S);
    trunk.torsoPivot.add(lanGlass);

    const lanBase = makeMesh('lantern_base_l', new THREE.CylinderGeometry(L.rLantern * 1.05, L.rLantern * 0.92, 0.018 * S, 12), matBrass);
    lanBase.position.set(lanPos[0] + 0.010 * S, lanPos[1] - 0.080 * S, lanPos[2] + 0.018 * S);
    trunk.torsoPivot.add(lanBase);

    // Back-View Focal Anchor: Infantry Field Pack, Canvas Bedroll & Wooden Canteen
    const backSurface = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.010 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const packZ = backSurface[2] - 0.058 * S;
    const packBodyGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.125 * S, 0.026 * S, 2, 2.4);
    const packBody = markNamedPart(makeMesh('field_pack_body', packBodyGeo, matLeather));
    packBody.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    const packFlap = makeMesh('field_pack_flap', makeRoundedBox(0.252 * S, 0.085 * S, 0.136 * S, 0.020 * S, 2, 2.4), matGambeson);
    packFlap.position.set(0, packY + 0.068 * S, packZ - 0.004 * S);
    trunk.upperTorsoHost.add(packFlap);

    for (const sgn of [-1, 1]) {
        const pBuckle = makeMesh(`pack_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass, false);
        pBuckle.position.set(sgn * 0.068 * S, packY + 0.022 * S, packZ - 0.068 * S);
        trunk.upperTorsoHost.add(pBuckle);
    }

    const bedrollGeo = makeLatheProfile([
        [0, -0.145 * S], [L.rBedroll * 0.92, -0.145 * S], [L.rBedroll, -0.125 * S],
        [L.rBedroll * 0.96, 0], [L.rBedroll, 0.125 * S], [L.rBedroll * 0.92, 0.145 * S], [0, 0.145 * S]
    ], 16);
    const bedroll = markNamedPart(makeMesh('field_bedroll', bedrollGeo, matSurcoat));
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, packY + 0.145 * S, packZ + 0.006 * S);
    trunk.upperTorsoHost.add(bedroll);
    bedrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const bStrap = makeMesh(`bedroll_strap_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rBedroll + 0.006 * S, L.rBedroll + 0.006 * S, 0.022 * S, 14), matLeather);
        bStrap.rotation.z = Math.PI * 0.5;
        bStrap.position.set(sgn * 0.072 * S, packY + 0.145 * S, packZ + 0.006 * S);
        trunk.upperTorsoHost.add(bStrap);
    }

    const canteenGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rCanteen * 0.85, -0.026 * S], [L.rCanteen, -0.012 * S],
        [L.rCanteen, 0.012 * S], [L.rCanteen * 0.85, 0.026 * S], [0, 0.026 * S]
    ], 14);
    const canteen = makeMesh('field_canteen', canteenGeo, matWood);
    canteen.rotation.z = Math.PI * 0.5;
    canteen.position.set(0.132 * S, packY - 0.032 * S, packZ + 0.005 * S);
    trunk.upperTorsoHost.add(canteen);
    canteenGeo.dispose();

    const canteenStopper = makeMesh('canteen_stopper', new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.024 * S, 8), matBrass, false);
    canteenStopper.position.set(0.132 * S, packY + 0.012 * S, packZ + 0.005 * S);
    trunk.upperTorsoHost.add(canteenStopper);

    // Neck Bridge, Vinyl Head, Eyes, Blush, Facial Features & Hairstyle
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: pal.eye, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blush = makeMesh(`blush_${tag}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matBlush, false);
        blush.scale.set(1.35, 0.72, 0.35);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'bare_head') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        // Iconic Medieval Kettle Hat (Conformed Steel Dome + Wide Sloped Protective Brim + Rivet Band + Chin Strap)
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, {
            style: 'hard_hat', expand: 1.07, crownExpand: 1.13, sideExpand: 1.07, backExpand: 1.07,
            wallThick: 0.015 * S, brimWidth: 0.032 * S, crownRidge: 0.016 * S, frontCutRatio: 0.14
        }), 0.12);
        const helmDome = markNamedPart(makeMesh('kettle_hat_dome', helmGeo, matSteel));
        helmDome.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmDome);
        helmGeo.dispose();

        const rInnerBrim = L.headRx * 1.03;
        const rOuterBrim = L.headRx * 1.58;
        const brimProfile = [
            [0, 0.042 * S],
            [rInnerBrim, 0.036 * S],
            [rOuterBrim, -0.022 * S],
            [rOuterBrim + 0.009 * S, -0.030 * S],
            [rOuterBrim - 0.002 * S, -0.040 * S],
            [rInnerBrim - 0.004 * S, 0.016 * S],
            [0, 0.018 * S]
        ];
        const brimGeo = bakeConvexEdgeHighlight(makeLatheProfile(brimProfile, 28, [1.0, 1.0, 1.06]), 0.12);
        const kettleBrim = markNamedPart(makeMesh('kettle_hat_brim', brimGeo, matSteel));
        kettleBrim.position.set(0, L.headH * 0.62, -0.004 * S);
        kettleBrim.rotation.x = -0.06;
        trunk.headPivot.add(kettleBrim);
        brimGeo.dispose();

        const hatBandGeo = makeLatheProfile([
            [0, 0.026 * S], [rInnerBrim + 0.014 * S, 0.026 * S],
            [rInnerBrim + 0.018 * S, 0.052 * S], [0, 0.052 * S]
        ], 24, [1.0, 1.0, 1.04]);
        const hatBand = makeMesh('kettle_hat_band', hatBandGeo, matBrass);
        hatBand.position.set(0, L.headH * 0.62, -0.004 * S);
        hatBand.rotation.x = -0.06;
        trunk.headPivot.add(hatBand);
        hatBandGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.020 * S, 0.016 * S], [0.010 * S, 0.032 * S], [0, 0.038 * S]
        ], 12);
        const finial = makeMesh('kettle_hat_finial', finialGeo, matBrass);
        finial.position.set(0, L.headH * 1.02, 0);
        trunk.headPivot.add(finial);
        finialGeo.dispose();

        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const rRiv = rInnerBrim + 0.020 * S;
            const rivet = makeMesh(`kettle_rivet_${i}`, new THREE.SphereGeometry(0.009 * S, 8, 6), matBrass, false);
            rivet.position.set(Math.sin(ang) * rRiv, L.headH * 0.658, Math.cos(ang) * rRiv * 1.04 - 0.004 * S);
            trunk.headPivot.add(rivet);
        }

        for (const sgn of [-1, 1]) {
            const strapPts = [
                [sgn * L.headRx * 0.98, L.headH * 0.56, 0.02 * S],
                [sgn * L.headRx * 0.88, L.headH * 0.24, 0.065 * S],
                [sgn * 0.025 * S, L.headH * 0.05, 0.115 * S]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.010 * S, 10, 6, { profile: 'strap', aspect: 0.45 });
            trunk.headPivot.add(makeMesh(`kettle_chinstrap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather));
            strapGeo.dispose();
        }
        const chinBuckle = makeMesh('kettle_chin_buckle', makeRoundedBox(0.026 * S, 0.020 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass, false);
        chinBuckle.position.set(0, L.headH * 0.05, 0.120 * S);
        trunk.headPivot.add(chinBuckle);

        if (headgearStyle === 'kettle_plumed') {
            const plumeSocket = markNamedPart(makeMesh('kettle_plume_socket', new THREE.CylinderGeometry(0.018 * S, 0.014 * S, 0.056 * S, 10), matBrass));
            plumeSocket.position.set(rInnerBrim + 0.018 * S, L.headH * 0.72, 0.015 * S);
            plumeSocket.rotation.set(-0.18, 0, -0.35);
            trunk.headPivot.add(plumeSocket);

            const plumePts = [
                [rInnerBrim + 0.022 * S, L.headH * 0.74, 0.012 * S],
                [rInnerBrim + 0.075 * S, L.headH * 0.98, -0.035 * S],
                [rInnerBrim + 0.095 * S, L.headH * 1.12, -0.145 * S],
                [rInnerBrim + 0.065 * S, L.headH * 1.04, -0.255 * S]
            ];
            const plumeGeo = makeTaperedTube(plumePts, [0.014 * S, 0.034 * S, 0.028 * S, 0.006 * S], 14, 8, {
                profile: 'blade_lock', widthHint: [1, 0, 0]
            });
            trunk.headPivot.add(markNamedPart(makeMesh('kettle_plume_main', plumeGeo, matPlume)));
            plumeGeo.dispose();

            const plumeSubPts = [
                [rInnerBrim + 0.020 * S, L.headH * 0.75, 0.018 * S],
                [rInnerBrim + 0.055 * S, L.headH * 0.94, 0.030 * S],
                [rInnerBrim + 0.050 * S, L.headH * 1.06, -0.055 * S]
            ];
            const plumeSubGeo = makeTaperedTube(plumeSubPts, [0.010 * S, 0.022 * S, 0.005 * S], 10, 6, {
                profile: 'blade_lock', widthHint: [1, 0, 0]
            });
            trunk.headPivot.add(makeMesh('kettle_plume_secondary', plumeSubGeo, matPlume));
            plumeSubGeo.dispose();
        }
    }

    // Skinned Arms, Steel Vambraces, Elbow Couters, Leather Gauntlets & Articulated Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matGambeson, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.92, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matSteel)));
        vambraceGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.24, clearance: 0.018 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_trim_${side}`, cuffTrimGeo, matBrass));
        cuffTrimGeo.dispose();

        const couterGeo = makeCurvedPatch(0.068 * S, 0.072 * S, 0.016 * S, 3.8, 3.2, { oval: 0.85 });
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matSteel);
        couter.position.set(sgn * 0.022 * S, -0.006 * S, -0.048 * S);
        couter.rotation.y = Math.PI;
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.145 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRiv = makeMesh(`pauldron_rivet_${side}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matBrass, false);
            pRiv.position.set(sgn * (pW * 0.52), 0.024 * S, 0.042 * S);
            pPivot.add(pRiv);

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.12 * S, 0.018 * S, 3.0 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.12 * S), { oval: 0.65 }), 0.10);
                const lame = makeMesh(`pauldron_lame_${side}`, lameGeo, matBrass);
                lame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.68);
                lame.position.set(sgn * (pW * 0.54), -0.036 * S, 0);
                pPivot.add(lame);
                lameGeo.dispose();
            }
        }
    }

    // Skinned Legs, Steel Knee Cops, Shin Greaves & Stylized Infantry Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.082 * S, 0.088 * S, 0.020 * S, 3.6, 3.0, { oval: 0.82 }), 0.12);
        const kneeCop = markNamedPart(makeMesh(`knee_cop_${side}`, kneeGeo, matSteel));
        kneeCop.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeCop);
        kneeGeo.dispose();

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.66, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        }), 0.10);
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matSteel));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & Role-Extended Blind-Plug Sockets + Analytical Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.22, 0, 0.15], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [-pelvisW * 0.54, 0.04 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_infantry_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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