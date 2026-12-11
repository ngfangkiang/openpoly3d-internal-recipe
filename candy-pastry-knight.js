// Asset: candy_pastry_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Candy-Kingdom Royal Pastry Knight — Vinyl Chibi Paladin (Hybrid Skinned Biped)
// Glazed wafer cuirass, royal icing cape, crown/visor/beret headgear & sugar-crystal core

export const meta = {
    id: 'candy_pastry_knight',
    name: 'Candy-Kingdom Royal Pastry Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'knight', 'paladin', 'candy_fairytale', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_strawberry', options: ['royal_strawberry', 'mint_macaron', 'dark_ganache'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'crowned_helm', options: ['crowned_helm', 'pastry_visor', 'royal_beret'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Strawberry', values: { colorway: 'royal_strawberry', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'crowned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Tartlet', values: { colorway: 'mint_macaron', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'royal_beret', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Macaron Champion', values: { colorway: 'royal_strawberry', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'crowned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Ganache Guard', values: { colorway: 'dark_ganache', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'pastry_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Visor Sentinel', values: { colorway: 'mint_macaron', accentColor: '#FF3B6B', buildWidth: 1.01, pauldronsTier: 3, headgearStyle: 'pastry_visor', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_cane_halberd', 'wafer_royal_shield', 'gingerbread_warhorse', 'sugar_spire_citadel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        mountPivotAtLocal, makeBonePivot, registerJoint, registerStyleUpdater, registerMaterialEffect,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_strawberry', 'mint_macaron', 'dark_ganache'], 'royal_strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['crowned_helm', 'pastry_visor', 'royal_beret'], 'crowned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_strawberry: {
            armor: '#FFF1E0', icing: '#E04E6D', cream: '#FFF8EE', leather: '#5E3828',
            gold: '#E0A84B', skin: '#F4C6A8', hair: '#6E3D22', sole: '#3B231B',
            gem: '#FF3B6B', cherry: '#D92B4B', blush: '#FF8A80'
        },
        mint_macaron: {
            armor: '#C2EEDF', icing: '#7B4B94', cream: '#F5FFF9', leather: '#4E342A',
            gold: '#D8B25C', skin: '#F4C6A8', hair: '#3B2820', sole: '#2D242E',
            gem: '#00E5FF', cherry: '#E04E6D', blush: '#FF8A80'
        },
        dark_ganache: {
            armor: '#4A2F26', icing: '#C96A2B', cream: '#F6E7D4', leather: '#2E1D17',
            gold: '#E6B84C', skin: '#F2C1A0', hair: '#262A34', sole: '#1E1614',
            gem: '#FF9E2C', cherry: '#C93B4B', blush: '#FF8A80'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_strawberry;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_pastry_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matArmor = makeMat('mat_pastry_armor', 'primary_surface', { color: pal.armor, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22 });
    const matCream = makeMat('mat_pastry_cream', 'primary_surface', { color: pal.cream, roughness: 0.46, metalness: 0.04, aoBottom: 0.78 });
    const matCape = makeMat('mat_pastry_cape', 'cloth_accent', { color: pal.icing, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_pastry_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matGold = makeMat('mat_pastry_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_pastry_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_pastry_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02 });
    const matCherry = makeMat('mat_pastry_cherry', 'cloth_accent', { color: pal.cherry, roughness: 0.16, metalness: 0.08, hdrClearcoat: 0.65 });
    const matBlush = makeMat('mat_pastry_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matGem = makeMat('mat_pastry_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.15] });

    const matCrestDecal = makeCanvasDecal('mat_pastry_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.icing;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.cream;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.24, cy + h * 0.14);
        ctx.lineTo(cx - w * 0.20, cy - h * 0.16);
        ctx.lineTo(cx - w * 0.08, cy - h * 0.02);
        ctx.lineTo(cx, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.08, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.20, cy - h * 0.16);
        ctx.lineTo(cx + w * 0.24, cy + h * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.gold;
        ctx.fillRect(cx - w * 0.24, cy + h * 0.15, w * 0.48, h * 0.07);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_strawberry;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pastry_armor) matByName.mat_pastry_armor.color.set(p.armor);
        if (matByName.mat_pastry_cream) matByName.mat_pastry_cream.color.set(p.cream);
        if (matByName.mat_pastry_cape) matByName.mat_pastry_cape.color.set(p.icing);
        if (matByName.mat_pastry_leather) matByName.mat_pastry_leather.color.set(p.leather);
        if (matByName.mat_pastry_gold) matByName.mat_pastry_gold.color.set(p.gold);
        if (matByName.mat_pastry_hair) matByName.mat_pastry_hair.color.set(p.hair);
        if (matByName.mat_pastry_sole) matByName.mat_pastry_sole.color.set(p.sole);
        if (matByName.mat_pastry_cherry) matByName.mat_pastry_cherry.color.set(p.cherry);
        if (matByName.mat_pastry_gem) {
            matByName.mat_pastry_gem.color.set(g);
            setDayEmissive(matByName.mat_pastry_gem, g, 0.25);
            setNightEmissive(matByName.mat_pastry_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.07 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCape)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_royal_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGem = makeMesh('char_belt_sugar_gem', new THREE.OctahedronGeometry(0.016 * S, 1), matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    beltGem.scale.set(1.0, 1.15, 0.65);
    trunk.torsoPivot.add(beltGem);

    // Chest heraldry medallion + energy core crystal
    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const rMedallion = 0.052 * S;
    const medGeo = makeLatheProfile([
        [0, -0.012 * S], [rMedallion * 0.88, -0.012 * S], [rMedallion, -0.004 * S],
        [rMedallion, 0.008 * S], [rMedallion * 0.90, 0.012 * S], [0, 0.012 * S]
    ], 20);
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('char_chest_medallion', medGeo, matGold));
    medMesh.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('decal_pastry_crest', medMesh, matCrestDecal, [rMedallion * 1.62, rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1] - rMedallion * 0.95), chestMedPos[2] + 0.006 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const rGem = 0.019 * S;
    const coreGem = markNamedPart(makeMesh('sugar_heart_core', new THREE.OctahedronGeometry(rGem, 1), matGem, false));
    coreGem.scale.set(1.0, 1.25, 0.75);
    corePivot.add(coreGem);

    // Hero Asymmetry 1: Diagonal caramel sash strap + left-chest macaron clasp
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.25, 0.012 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_caramel_sash', sashGeo, matGold)));
    sashGeo.dispose();

    // Hero Asymmetry 2: Right-hip macaron pouch + left-hip royal sheath ring
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.46, 0.016 * S);
    const pouchGeo = makeLatheProfile([
        [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.048 * S, -0.012 * S],
        [0.042 * S, 0], [0.048 * S, 0.012 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
    ], 16);
    pouchGeo.rotateZ(Math.PI * 0.5);
    const pouchMesh = markNamedPart(makeMesh('hip_macaron_pouch_r', pouchGeo, matArmor));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchCream = makeMesh('hip_macaron_filling_r', new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.012 * S, 16), matCream);
    pouchCream.rotation.z = Math.PI * 0.5;
    pouchCream.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchCream);

    const sheathRingPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.50, 0.012 * S);
    const sheathBracket = makeMesh('hip_sheath_ring_l', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 16), matGold);
    sheathBracket.position.set(sheathRingPos[0], sheathRingPos[1] - 0.01 * S, sheathRingPos[2]);
    sheathBracket.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(sheathBracket);

    // Sculpted frosting neck collar + neck bridge
    const collarGeo = makeLatheProfile([
        [0, -0.018 * S], [0.068 * S, -0.018 * S], [0.104 * S, -0.004 * S],
        [0.108 * S, 0.014 * S], [0.088 * S, 0.028 * S], [0.062 * S, 0.028 * S], [0, 0.028 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('pastry_frosting_collar', collarGeo, matCream));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Vinyl Head, Stylized Eyes, Blush & Facial Features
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

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    // Headgear & Hair Variants
    if (headgearStyle === 'crowned_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'open_face', expand: 0.022 * S, crownExpand: 0.028 * S, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 32, faceBotElevDeg: -38
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('pastry_royal_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const rCrown = 0.125 * S;
        const crownBandGeo = makeLatheProfile([
            [0, 0], [rCrown * 0.94, 0], [rCrown, 0.012 * S],
            [rCrown * 1.06, 0.048 * S], [rCrown * 0.92, 0.056 * S], [0, 0.056 * S]
        ], 18);
        const crownBand = markNamedPart(makeMesh('wafer_crown_band', crownBandGeo, matGold));
        crownBand.position.set(0, L.headH * 0.95, -0.008 * S);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
            const peakGeo = new THREE.ConeGeometry(0.024 * S, 0.068 * S, 6);
            const peak = makeMesh(`wafer_crown_peak_${i + 1}`, peakGeo, matGold);
            peak.position.set(Math.sin(ang) * rCrown * 0.88, L.headH * 1.03, Math.cos(ang) * rCrown * 0.88 - 0.008 * S);
            trunk.headPivot.add(peak);
        }

        const frostingDollopGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.072 * S, 0.022 * S], [0.052 * S, 0.048 * S], [0.024 * S, 0.066 * S], [0, 0.072 * S]
        ], 14);
        const frostingDollop = makeMesh('crown_frosting_dollop', frostingDollopGeo, matCream);
        frostingDollop.position.set(0, L.headH * 0.99, -0.008 * S);
        trunk.headPivot.add(frostingDollop);
        frostingDollopGeo.dispose();

        const rCherry = 0.028 * S;
        const cherryMesh = markNamedPart(makeMesh('crown_candied_cherry', new THREE.SphereGeometry(rCherry, 14, 12), matCherry));
        cherryMesh.position.set(0, L.headH * 1.06 + rCherry * 0.55, -0.008 * S);
        trunk.headPivot.add(cherryMesh);
    } else if (headgearStyle === 'pastry_visor') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 0.024 * S, crownExpand: 0.030 * S, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 54, faceTopElevDeg: 34, faceBotElevDeg: -36
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('pastry_combat_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotOffset = [0, 0.02 * S, 0.04 * S];
        const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOffset });
        const visorMesh = markNamedPart(makeMesh('pastry_sugar_visor', visorGeo, matGold));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        const plumeGeo = makeTaperedTube([
            [0, L.headH * 0.96, 0.02 * S],
            [0, L.headH * 1.06, -0.04 * S],
            [0, L.headH * 1.02, -0.15 * S],
            [0, L.headH * 0.88, -0.22 * S]
        ], [0.026 * S, 0.038 * S, 0.032 * S, 0.012 * S], 14, 10, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('meringue_helm_plume', plumeGeo, matCream)));
        plumeGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const beretGroup = new THREE.Group();
        beretGroup.name = 'royal_pastry_beret';
        beretGroup.position.set(0.018 * S, L.headH * 0.88, -0.012 * S);
        beretGroup.rotation.set(-0.14, 0.12, 0.18);
        trunk.headPivot.add(beretGroup);

        const beretGeo = makeLatheProfile([
            [0, -0.025 * S], [0.165 * S, -0.025 * S], [0.185 * S, 0.005 * S],
            [0.225 * S, 0.045 * S], [0.210 * S, 0.095 * S], [0.145 * S, 0.125 * S], [0, 0.132 * S]
        ], 20);
        beretGroup.add(markNamedPart(makeMesh('beret_meringue_cap', beretGeo, matCream)));
        beretGeo.dispose();

        const beretBandGeo = makeLatheProfile([
            [0, -0.028 * S], [0.174 * S, -0.028 * S], [0.180 * S, 0.008 * S], [0, 0.008 * S]
        ], 20);
        beretGroup.add(makeMesh('beret_icing_band', beretBandGeo, matCape));
        beretBandGeo.dispose();

        const beretBrooch = makeMesh('beret_gold_brooch', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.014 * S, 12), matGold);
        beretBrooch.rotation.x = Math.PI * 0.5;
        beretBrooch.position.set(0.08 * S, 0.01 * S, 0.168 * S);
        beretGroup.add(beretBrooch);
    }

    // Arms, Bracers, Mitten Hands & Tiered Pastry Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matArmor, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, bracerGeo, matGold)));
        bracerGeo.dispose();

        const cuffPiping = makeMesh(`gauntlet_piping_${side}`, new THREE.TorusGeometry(0.054 * S, 0.009 * S, 8, 16), matCream);
        cuffPiping.rotation.x = Math.PI * 0.5;
        cuffPiping.position.set(0, -0.025 * S, 0);
        arm.lowerAttachFrame.add(cuffPiping);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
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
            const pW = 0.132 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_wafer_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 1.04, 0.032 * S, 0.016 * S, 2.6 / Math.max(0.05, pW), 0.8, { oval: 0.45 });
            const pTrim = makeMesh(`pauldron_piping_${side}`, pTrimGeo, matGold);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pTrim.position.set(sgn * (pW * 0.44), -0.012 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeLatheProfile([
                    [0, -0.016 * S], [0.036 * S, -0.016 * S], [0.044 * S, 0], [0.036 * S, 0.016 * S], [0, 0.016 * S]
                ], 14);
                const crestMesh = makeMesh(`pauldron_macaron_crest_${side}`, crestGeo, matCape);
                crestMesh.position.set(sgn * (pW * 0.28), 0.058 * S, 0);
                crestMesh.rotation.z = -sgn * 0.34;
                pPivot.add(crestMesh);
                crestGeo.dispose();
            }
        }
    }

    // Legs (armor-tightened limits), Knee Cops & Stylized Pastry Boots
    const legLimitScale = roleProfile.limitsScale || 0.72;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-36 * legLimitScale), Math.round(32 * legLimitScale)], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.084 * S, 0.018 * S, 6.0, 5.0, { oval: 0.78 }), 0.12);
        const kneeMesh = makeMesh(`knee_cop_${side}`, kneeGeo, matArmor);
        kneeMesh.position.set(0, 0.008 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matSole, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Back-View Focal Anchor: Royal Icing Skinned Cape (called AFTER outer garment shells)
    if (roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.66 * S,
            topWidth: 0.30 * S * buildWidth, bottomWidthRatio: 1.52,
            flareZ: -0.11 * S, pleatAmp: 0.014 * S, pleatCount: 4,
            claspMat: matGold, shoulderStrap: true
        });
    }

    // Mandatory & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [sheathRingPos[0] + 0.018 * S, sheathRingPos[1] - 0.01 * S, sheathRingPos[2]], [0, 0, 0], {
        accepts: ['weapon_melee']
    });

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