// Asset: sorcerer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Arcane Sorcerer (biped_humanoid, 1.75m, hybrid soft-rigged coattail + rotating dorsal runic halo)
// Hero Asymmetry: Tilted pointed hat cone, diagonal mana-vial bandolier, left-hip scroll pouch, right-shoulder familiar perch

export const meta = {
    id: 'sorcerer',
    name: 'Arcane Sorcerer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'arcane_caster'],
    sceneTags: ['character', 'mage', 'sorcerer', 'wizard', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_pyromancer', 'emerald_arcanist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pointed_hat', options: ['pointed_hat', 'mage_hood', 'circlet_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Sorcerer', values: { colorway: 'astral_indigo', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Initiate', values: { colorway: 'emerald_arcanist', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'circlet_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Archmage', values: { colorway: 'crimson_pyromancer', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'pointed_hat', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Channeler', values: { colorway: 'astral_indigo', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mage_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Pyromancer', values: { colorway: 'crimson_pyromancer', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'mage_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_crystal_staff', 'levitating_spellbook_tome', 'astral_owl_familiar', 'runic_casting_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        evalVinylHeadPoint, makeStrutBetween, mountPivotAtLocal, makeBonePivot,
        makeCanvasDecal, mountSurfaceDecal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_pyromancer', 'emerald_arcanist'], 'astral_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['pointed_hat', 'mage_hood', 'circlet_only'], 'pointed_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { robe: '#2D3B7A', trim: '#4B2E6B', lining: '#EAE0CC', leather: '#5A3A22', metal: '#D4A24C', skin: '#F4C6A8', hair: '#2D253D', gem: '#00E5FF' },
        crimson_pyromancer: { robe: '#8C2838', trim: '#3D222A', lining: '#FFF0D8', leather: '#4E301C', metal: '#E0AC48', skin: '#F2C1A0', hair: '#262A34', gem: '#FF9E2C' },
        emerald_arcanist: { robe: '#266B54', trim: '#233B46', lining: '#EFE8D4', leather: '#5A3A22', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', gem: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        haloRadius: (pauldronsTier >= 3 ? 0.23 : 0.19) * S,
        haloBackZ: -(0.12 * S + 0.085 * S)
    });

    const matSkin = makeMat('mat_sorc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_sorc_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_sorc_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_sorc_trim', 'secondary_trim', { color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold' });
    const matLining = makeMat('mat_sorc_lining', 'primary_surface', { color: pal.lining, roughness: 0.88, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_sorc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matGold = makeMat('mat_sorc_gold', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDarkMetal = makeMat('mat_sorc_dark_metal', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_sorc_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_sorc_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_sorc_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? rOuter * 0.62 : rOuter * 0.24;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.40, emissive: gemHex, emissiveIntensity: nightMode ? 0.65 : 0.14, dayEmissive: gemHex, dayEmissiveIntensity: 0.14, nightEmissive: gemHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    const matTabardDecal = makeCanvasDecal('mat_sorc_tabard_decal', (ctx, w, h) => {
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84);
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.robe;
        ctx.beginPath();
        ctx.arc(w * 0.58, h * 0.31, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.56);
        ctx.lineTo(w * 0.64, h * 0.70);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.36, h * 0.70);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 512, roughness: 0.45, metalness: 0.32, emissive: gemHex, emissiveIntensity: nightMode ? 0.45 : 0.10, dayEmissive: gemHex, dayEmissiveIntensity: 0.10, nightEmissive: gemHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_sorc_robe) matByName.mat_sorc_robe.color.set(p.robe);
        if (matByName.mat_sorc_trim) matByName.mat_sorc_trim.color.set(p.trim);
        if (matByName.mat_sorc_lining) matByName.mat_sorc_lining.color.set(p.lining);
        if (matByName.mat_sorc_leather) matByName.mat_sorc_leather.color.set(p.leather);
        if (matByName.mat_sorc_gold) matByName.mat_sorc_gold.color.set(p.metal);
        if (matByName.mat_sorc_hair) matByName.mat_sorc_hair.color.set(p.hair);
        if (matByName.mat_sorc_gem) {
            matByName.mat_sorc_gem.color.set(g);
            setDayEmissive(matByName.mat_sorc_gem, g, 0.32);
            setNightEmissive(matByName.mat_sorc_gem, g, 1.45);
        }
        if (matByName.mat_sorc_medallion_decal) {
            setDayEmissive(matByName.mat_sorc_medallion_decal, g, 0.14);
            setNightEmissive(matByName.mat_sorc_medallion_decal, g, 0.65);
        }
        if (matByName.mat_sorc_tabard_decal) {
            setDayEmissive(matByName.mat_sorc_tabard_decal, g, 0.10);
            setNightEmissive(matByName.mat_sorc_tabard_decal, g, 0.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLining));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_robe_tunic', robeGeo, matRobe)));
    robeGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.64, L.torsoH * 0.96, { isTrimBand: true, thickness: 0.013 * S });
    const mantleMesh = markNamedPart(makeMesh('char_mantle_trim', mantleGeo, matTrim));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_waist_sash', sashGeo, matLeather));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    beltGem.scale.set(0.95, 1.15, 0.60);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const tabardGeo = makeRoundedBox(0.115 * S, 0.28 * S, 0.018 * S, 0.006 * S, 2, 2.3, 0.86);
    const tabardMesh = markNamedPart(makeMesh('front_tabard_panel', tabardGeo, matTrim));
    tabardMesh.position.set(0, -0.095 * S, pelvisD * 0.5 + 0.018 * S);
    tabardMesh.rotation.x = -0.06;
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardBarGeo = makeRoundedBox(0.122 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const tabardBar = makeMesh('front_tabard_bar', tabardBarGeo, matGold);
    tabardBar.position.set(0, -0.125 * S, 0);
    tabardMesh.add(tabardBar);
    tabardBarGeo.dispose();

    mountSurfaceDecal('front_tabard_decal', tabardMesh, matTabardDecal, [0.088 * S, 0.19 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.015 * S]
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.44, 0.006 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.092 * S, 0.048 * S, 0.012 * S, 2, 2.4, 0.92);
    const pouchMesh = markNamedPart(makeMesh('belt_pouch_body', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.012 * S, 0.04 * S, pouchPos[2]);
    pouchMesh.rotation.y = Math.PI * 0.44;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.076 * S, 0.036 * S, 0.054 * S, 0.009 * S, 2, 2.4);
    const pouchFlap = makeMesh('belt_pouch_flap', pouchFlapGeo, matTrim);
    pouchFlap.position.set(0, 0.032 * S, 0.004 * S);
    pouchMesh.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('belt_pouch_clasp', pouchClaspGeo, matGold);
    pouchClasp.position.set(0, 0.016 * S, 0.028 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const scrollGeo = makeLatheProfile([
        [0, -0.055 * S], [0.016 * S, -0.055 * S], [0.018 * S, -0.046 * S],
        [0.015 * S, 0.0], [0.018 * S, 0.046 * S], [0.016 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const scrollMesh = makeMesh('belt_scroll_roll', scrollGeo, matLining);
    scrollMesh.position.set(0, 0.056 * S, -0.004 * S);
    scrollMesh.rotation.z = Math.PI * 0.5;
    pouchMesh.add(scrollMesh);
    scrollGeo.dispose();

    const chestBroochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.006 * S);
    const broochGeo = makeLatheProfile([
        [0, -0.010 * S], [0.044 * S, -0.010 * S], [0.048 * S, 0.0],
        [0.042 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const broochMesh = markNamedPart(makeMesh('chest_brooch_bezel', broochGeo, matGold));
    broochMesh.position.set(chestBroochPos[0], trunk.toUpperTorsoY(chestBroochPos[1]), chestBroochPos[2]);
    broochMesh.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(broochMesh);
    broochGeo.dispose();

    mountSurfaceDecal('chest_brooch_decal', broochMesh, matMedallionDecal, [0.070 * S, 0.070 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.34, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.42, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('arcane_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialOffsets = [
        { y: L.torsoH * 0.62, ang: Math.PI * 0.18, tilt: -0.45 },
        { y: L.torsoH * 0.42, ang: -Math.PI * 0.08, tilt: -0.42 }
    ];
    const vialGeo = makeLatheProfile([
        [0, -0.028 * S], [0.013 * S, -0.026 * S], [0.015 * S, -0.005 * S],
        [0.012 * S, 0.016 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const vialCapGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (let i = 0; i < vialOffsets.length; i++) {
        const v = vialOffsets[i];
        const vPos = torsoSpec.evalOuterSurfaceAt(v.y, v.ang, 0.016 * S);
        const vial = makeMesh(`mana_vial_${i + 1}`, vialGeo, matGem, false);
        vial.position.set(vPos[0], vPos[1], vPos[2]);
        vial.rotation.set(0.12, v.ang, v.tilt);
        trunk.torsoPivot.add(vial);
        const cap = makeMesh(`mana_vial_cap_${i + 1}`, vialCapGeo, matGold);
        cap.position.set(0, 0.020 * S, 0);
        vial.add(cap);
    }
    vialGeo.dispose();
    vialCapGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.072 * S, 0], [0.088 * S, 0.052 * S],
        [0.074 * S, 0.056 * S], [0.058 * S, 0.008 * S], [0.060 * S, 0]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('sorcerer_collar', collarGeo, matTrim));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarRimGeo = new THREE.TorusGeometry(0.080 * S, 0.007 * S, 8, 20);
    const collarRim = makeMesh('sorcerer_collar_rim', collarRimGeo, matGold);
    collarRim.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.036 * S), -0.008 * S);
    collarRim.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(collarRim);
    collarRimGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 42], y: [-18, 18], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.44 * S, 0.016 * S, {
        segX: 8, segY: 8, centered: false, topWidthRatio: 0.76, bottomWidthRatio: 1.24,
        wrapCurvX: 1.15, curveZ: -0.055 * S, pleatAmp: 0.008 * S, pleatCount: 4
    });
    const coattailRig = bindAutoSkinByAxis('robe_coattail', coattailGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    for (const b of coattailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-16, 36], z: [-16, 16] } });
    }
    coattailGeo.dispose();

    const harnessPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.002 * S);
    const harnessGeo = makeRoundedBox(0.11 * S, 0.13 * S, 0.032 * S, 0.010 * S, 2, 2.4);
    const harnessMesh = markNamedPart(makeMesh('back_harness_plate', harnessGeo, matGold));
    harnessMesh.position.set(0, trunk.toUpperTorsoY(harnessPos[1]), harnessPos[2]);
    trunk.upperTorsoHost.add(harnessMesh);
    harnessGeo.dispose();

    const haloCenterY = trunk.toUpperTorsoY(L.torsoH * 0.76);
    makeStrutBetween('halo_bridge_strut', [0, trunk.toUpperTorsoY(harnessPos[1]), harnessPos[2] + 0.012 * S], [0, haloCenterY, L.haloBackZ], [0.018 * S, 0.015 * S], matDarkMetal, {
        embed: 0.016 * S, radialSeg: 8, parent: trunk.upperTorsoHost
    });

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloCenterY, L.haloBackZ], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const rHalo = L.haloRadius;
    const haloRingGeo = new THREE.TorusGeometry(rHalo, 0.013 * S, 10, 24);
    haloPivot.add(markNamedPart(makeMesh('halo_outer_ring', haloRingGeo, matGold)));
    haloRingGeo.dispose();

    const haloInnerGeo = new THREE.TorusGeometry(rHalo * 0.68, 0.007 * S, 8, 20);
    haloPivot.add(makeMesh('halo_inner_ring', haloInnerGeo, matDarkMetal));
    haloInnerGeo.dispose();

    const prongGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.006 * S], [0.010 * S, 0.048 * S], [0, 0.072 * S]
    ], 6);
    const orbGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const prong = makeMesh(`halo_prong_${i + 1}`, prongGeo, matGold);
        prong.position.set(Math.cos(ang) * rHalo * 0.92, Math.sin(ang) * rHalo * 0.92, 0);
        prong.rotation.z = ang - Math.PI * 0.5;
        haloPivot.add(prong);

        const cAng = (i * Math.PI) / 2;
        const orb = makeMesh(`halo_orb_${i + 1}`, orbGeo, matGem, false);
        orb.position.set(Math.cos(cAng) * rHalo, Math.sin(cAng) * rHalo, 0);
        haloPivot.add(orb);
    }
    prongGeo.dispose();
    orbGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', haloPivot, [0, 0, -0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
        limitsDeg: { y: [-360, 360], z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });
    const coreBezelGeo = new THREE.TorusGeometry(0.046 * S, 0.009 * S, 8, 16);
    corePivot.add(makeMesh('core_bezel', coreBezelGeo, matGold));
    coreBezelGeo.dispose();
    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
    const coreCrystal = markNamedPart(makeMesh('core_crystal', coreCrystalGeo, matGem, false));
    coreCrystal.scale.set(0.88, 1.32, 0.88);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blush.scale.set(1.35, 0.72, 0.45);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
    }
    blushGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const underHat = headgearStyle !== 'circlet_only';
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: !underHat, underHelmet: underHat });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'pointed_hat') {
        const hatGroup = makeMesh('sorcerer_hat_brim', makeLatheProfile([
            [0, -0.012 * S], [0.16 * S, -0.010 * S], [0.27 * S, -0.020 * S], [0.33 * S, -0.036 * S],
            [0.335 * S, -0.020 * S], [0.26 * S, 0.002 * S], [0.15 * S, 0.016 * S], [0, 0.016 * S]
        ], 24), matRobe);
        hatGroup.position.set(0, L.headH * 0.81, -0.010 * S);
        hatGroup.rotation.set(-0.08, 0, 0.09);
        trunk.headPivot.add(markNamedPart(hatGroup));

        const hatBandGeo = makeLatheProfile([
            [0, 0.005 * S], [0.172 * S, 0.005 * S], [0.166 * S, 0.062 * S], [0, 0.062 * S]
        ], 20);
        hatGroup.add(makeMesh('sorcerer_hat_band', hatBandGeo, matLeather));
        hatBandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.066 * S, 0.056 * S, 0.022 * S, 0.007 * S, 2, 2.5);
        const hatBuckle = makeMesh('sorcerer_hat_buckle', hatBuckleGeo, matGold);
        hatBuckle.position.set(0, 0.034 * S, 0.168 * S);
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();

        const hatGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const hatGem = makeMesh('sorcerer_hat_gem', hatGemGeo, matGem, false);
        hatGem.position.set(0, 0.034 * S, 0.180 * S);
        hatGem.scale.set(0.9, 1.1, 0.55);
        hatGroup.add(hatGem);
        hatGemGeo.dispose();

        const coneGeo = makeTaperedTube([
            [0, 0.010 * S, 0],
            [0.015 * S, 0.15 * S, -0.015 * S],
            [0.065 * S, 0.28 * S, -0.055 * S],
            [0.145 * S, 0.35 * S, -0.105 * S],
            [0.215 * S, 0.33 * S, -0.135 * S]
        ], [0.162 * S, 0.125 * S, 0.076 * S, 0.034 * S, 0.012 * S], 18, 16, { capEnds: true });
        hatGroup.add(markNamedPart(makeMesh('sorcerer_hat_cone', coneGeo, matRobe)));
        coneGeo.dispose();

        const tipStarGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
        const tipStar = makeMesh('sorcerer_hat_tip_star', tipStarGeo, matGold);
        tipStar.position.set(0.222 * S, 0.326 * S, -0.138 * S);
        hatGroup.add(tipStar);
        tipStarGeo.dispose();
    } else if (headgearStyle === 'mage_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', tailLength: 0.20 * S, browOverhang: 0.028 * S, faceOpenHalfWDeg: 56
        });
        const hoodMesh = markNamedPart(makeMesh('sorcerer_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodPinPos = evalVinylHeadPoint(L.headH, 0, 48, 0.045 * S);
        const hoodPinGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.5);
        const hoodPin = makeMesh('hood_brow_emblem', hoodPinGeo, matGold);
        hoodPin.position.set(hoodPinPos[0], L.headH * 0.46 + hoodPinPos[1], hoodPinPos[2]);
        trunk.headPivot.add(hoodPin);
        hoodPinGeo.dispose();
    } else {
        const circletPts = [];
        for (let a = -95; a <= 95; a += 19) {
            const pt = evalVinylHeadPoint(L.headH, a, 28, 0.022 * S);
            circletPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 20, 8, { capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('arcane_circlet_band', circletGeo, matGold)));
        circletGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 31, 0.030 * S);
        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
        const crownGem = makeMesh('arcane_circlet_gem', crownGemGeo, matGem, false);
        crownGem.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        crownGem.scale.set(0.85, 1.35, 0.65);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.92, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.024 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matTrim));
        sleeveCuffGeo.dispose();

        const goldTrimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.96, clearance: 0.020 * S, flareTop: 0.008 * S, flareBot: 0.014 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_gold_trim_${side}`, goldTrimGeo, matGold));
        goldTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.75 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matGold);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0));
            const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
            pGem.position.set(sgn * (pW * 0.44), 0.044 * S, 0);
            pPivot.add(pGem);
            pGemGeo.dispose();

            if (pauldronsTier >= 3) {
                const pTierGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.11 * S, 0.016 * S, 2.8 / Math.max(0.05, pW * 0.88), 1.3 / Math.max(0.05, 0.11 * S), { oval: 0.72 }), 0.10);
                const pTier = makeMesh(`pauldron_outer_${side}`, pTierGeo, matTrim);
                pTier.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                pTier.position.set(sgn * (pW * 0.58), -0.018 * S, 0);
                pPivot.add(pTier);
                pTierGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 30], y: [-18, 18], z: [-16, 16] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matDarkMetal, hardware: matGold }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.025 * S, 0.05 * S, pouchPos[2]], [0, Math.PI * 0.44, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW - 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), -0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_sorcerer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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