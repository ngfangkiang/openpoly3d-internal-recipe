// Asset: orc_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi heavy-armored Orc Paladin with tusked jaw, tiered pauldrons,
// modular combat helm/topknot/mohawk headgear, radiant oath-core, and skinned cape.

export const meta = {
    id: 'orc_paladin',
    name: 'Orc Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'heavy_armor'],
    sceneTags: ['character', 'orc', 'paladin', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunsteel_oath', options: ['sunsteel_oath', 'obsidian_vanguard', 'emerald_crusader'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.02, max: 1.32, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'topknot', 'mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunsteel Oath', values: { colorway: 'sunsteel_oath', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Initiate Scribe', values: { colorway: 'emerald_crusader', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'topknot', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Templar', values: { colorway: 'sunsteel_oath', accentColor: '#FF9E2C', buildWidth: 1.30, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Vigil', values: { colorway: 'obsidian_vanguard', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Warchief Vow', values: { colorway: 'emerald_crusader', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'mohawk', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orc_sunsteel_warhammer', 'paladin_tower_shield', 'oathkeeper_war_boar', 'orcish_chapel_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunsteel_oath', 'obsidian_vanguard', 'emerald_crusader'], 'sunsteel_oath');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.02, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'topknot', 'mohawk'], 'open_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        sunsteel_oath: { plate: '#B8C4D0', trim: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', skin: '#6F9B58', hair: '#262A34', ivory: '#F5EEDB', gem: '#FF9E2C' },
        obsidian_vanguard: { plate: '#3A414A', trim: '#B8C4D0', cloth: '#2F6FD6', leather: '#3B2820', skin: '#5B8252', hair: '#232732', ivory: '#EDE4CE', gem: '#00E5FF' },
        emerald_crusader: { plate: '#9AA8B4', trim: '#D4A24C', cloth: '#3B8C5A', leather: '#5A3A22', skin: '#78A15E', hair: '#3B2820', ivory: '#F5EEDB', gem: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sunsteel_oath;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.048 * S,
        hasCape: pauldronsTier >= 2
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matPlate = makeMat('mat_paladin_plate', 'primary_surface', { color: pal.plate, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matTrim = makeMat('mat_paladin_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.38 });
    const matCloth = makeMat('mat_paladin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_orc_hair', 'secondary_trim', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matIvory = makeMat('mat_orc_ivory', 'stone_mineral', { color: pal.ivory, roughness: 0.38, metalness: 0.02, microKind: 'horn_bone' });
    const matGem = makeMat('mat_oath_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const tabardDecalMat = makeCanvasDecal('mat_paladin_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.48;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.14);
        ctx.lineTo(w * 0.82, h * 0.14);
        ctx.lineTo(w * 0.82, h * 0.62);
        ctx.lineTo(cx, h * 0.88);
        ctx.lineTo(w * 0.18, h * 0.62);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18);
            ctx.lineTo(cx + Math.cos(a - 0.18) * 34, cy + Math.sin(a - 0.18) * 34);
            ctx.lineTo(cx + Math.cos(a) * 58, cy + Math.sin(a) * 58);
            ctx.lineTo(cx + Math.cos(a + 0.18) * 34, cy + Math.sin(a + 0.18) * 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.55, metalness: 0.20, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunsteel_oath;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_paladin_plate) matByName.mat_paladin_plate.color.set(p.plate);
        if (matByName.mat_paladin_trim) matByName.mat_paladin_trim.color.set(p.trim);
        if (matByName.mat_paladin_cloth) matByName.mat_paladin_cloth.color.set(p.cloth);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_oath_core) {
            matByName.mat_oath_core.color.set(g);
            setDayEmissive(matByName.mat_oath_core, g, 0.30);
            setNightEmissive(matByName.mat_oath_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis, Faulds, Tassets & Tabards
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.3, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontTabardGeo = makeRoundedBox(0.14 * S, 0.25 * S, 0.022 * S, 0.008 * S, 2, 2.2, 0.88);
    const frontTabard = markNamedPart(makeMesh('paladin_tabard_front', frontTabardGeo, matCloth));
    frontTabard.position.set(0, -0.055 * S, pelvisD * 0.5 + 0.014 * S);
    frontTabard.rotation.x = -0.08;
    trunk.hipsPivot.add(frontTabard);
    mountSurfaceDecal('sigil_tabard_front', frontTabard, tabardDecalMat, [0.11 * S, 0.15 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    frontTabardGeo.dispose();

    const backTabardGeo = makeRoundedBox(0.15 * S, 0.24 * S, 0.022 * S, 0.008 * S, 2, 2.2, 0.90);
    const backTabard = makeMesh('paladin_tabard_back', backTabardGeo, matCloth);
    backTabard.position.set(0, -0.05 * S, -(pelvisD * 0.5 + 0.014 * S));
    backTabard.rotation.x = 0.09;
    trunk.hipsPivot.add(backTabard);
    backTabardGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.13 * S, 0.16 * S, 0.020 * S, 2.4 / (0.13 * S), 0.8 / (0.16 * S), { oval: 0.65 }), 0.10);
        const tasset = makeMesh(`tasset_${side}`, tassetGeo, matPlate);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.012 * S), -0.02 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const tassetRim = makeMesh(`tasset_trim_${side}`, makeRoundedBox(0.014 * S, 0.020 * S, 0.105 * S, 0.004 * S, 2, 2.4), matTrim);
        tassetRim.position.set(sgn * (pelvisW * 0.5 + 0.024 * S), -0.088 * S, 0.01 * S);
        trunk.hipsPivot.add(tassetRim);
    }

    // Torso, Layered Gambeson, Heavy Cuirass & Waist Belt (3 conformed shells max)
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_surcoat', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S }), 0.12);
    const cuirass = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matPlate));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Belt Buckle & Hero Asymmetry: Diagonal Oath-Bandolier + Right Hip Reliquary Pouch
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTrim);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.036 * S, 0.032 * S, 0.028 * S, 0.006 * S, 2, 2.4), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.006 * S);
    trunk.torsoPivot.add(buckleGem);

    const strapGeo = makeTorsoConformedStrap(torsoSpec, [L.torsoW * 0.34, L.torsoH * 0.88, 0.02 * S], [-L.torsoW * 0.42, 0.11 * S, 0.04 * S], {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('oath_bandolier', strapGeo, matLeather));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.42, 0.018 * S);
    const hipPouch = makeMesh('reliquary_pouch_r', makeRoundedBox(0.065 * S, 0.088 * S, 0.052 * S, 0.012 * S, 2, 2.3), matLeather);
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = -Math.PI * 0.42;
    trunk.torsoPivot.add(hipPouch);

    const pouchClasp = makeMesh('reliquary_pouch_clasp', makeRoundedBox(0.026 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4), matTrim);
    pouchClasp.position.set(pouchPos[0] - 0.024 * S, pouchPos[1] + 0.006 * S, pouchPos[2] + 0.008 * S);
    trunk.torsoPivot.add(pouchClasp);

    // Chest Sun-Oath Energy Core (core_pivot)
    const chestCorePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.012 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestCorePos[0], trunk.toUpperTorsoY(chestCorePos[1]), chestCorePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const sunBezel = makeMesh('oath_core_bezel', makeRoundedBox(0.088 * S, 0.088 * S, 0.024 * S, 0.014 * S, 2, 2.4), matTrim);
    sunBezel.rotation.z = Math.PI * 0.25;
    corePivot.add(sunBezel);
    const sunCrystal = makeMesh('oath_core_crystal', makeRoundedBox(0.048 * S, 0.048 * S, 0.032 * S, 0.010 * S, 2, 2.2), matGem, false);
    sunCrystal.rotation.z = Math.PI * 0.25;
    sunCrystal.position.z = 0.006 * S;
    corePivot.add(sunCrystal);

    // Back-View Focal Anchor: Dorsal Spine Plates & Oath-Lantern Reliquary
    const backCorePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.014 * S);
    const backPlinth = makeMesh('dorsal_spine_plate', makeRoundedBox(0.14 * S, 0.22 * S, 0.036 * S, 0.010 * S, 2, 2.4, 0.92), matPlate);
    backPlinth.position.set(0, trunk.toUpperTorsoY(backCorePos[1]), backCorePos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backPlinth);

    const dorsalHousing = makeMesh('dorsal_reliquary_frame', makeRoundedBox(0.082 * S, 0.115 * S, 0.048 * S, 0.010 * S, 2, 2.4), matTrim);
    dorsalHousing.position.set(0, trunk.toUpperTorsoY(backCorePos[1] + 0.02 * S), backCorePos[2] - 0.026 * S);
    trunk.upperTorsoHost.add(dorsalHousing);

    const dorsalPrism = makeMesh('dorsal_reliquary_gem', makeRoundedBox(0.042 * S, 0.068 * S, 0.054 * S, 0.008 * S, 2, 2.3), matGem, false);
    dorsalPrism.position.set(0, trunk.toUpperTorsoY(backCorePos[1] + 0.02 * S), backCorePos[2] - 0.030 * S);
    trunk.upperTorsoHost.add(dorsalPrism);

    // Neck Bridge & Sculpted Gorget Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetPts = [];
    const rCollar = 0.088 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        gorgetPts.push([Math.cos(a) * rCollar * 1.12, 0.008 * S * Math.cos(a), Math.sin(a) * rCollar]);
    }
    const gorgetGeo = makeTaperedTube(gorgetPts, 0.024 * S, 20, 10, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    const gorget = markNamedPart(makeMesh('paladin_gorget', gorgetGeo, matPlate));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    // Head, Pointed Orc Ears, Slit Eyes & Tusked Jaw
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], L.headH * 0.46 + earBase[1], earBase[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-15, 15], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.020 * S, -0.014 * S],
            [sgn * 0.105 * S, 0.048 * S, -0.032 * S]
        ], [0.030 * S, 0.020 * S, 0.005 * S], 10, 8, { profile: 'blade_lock', aspect: 1.35, normalHint: [0, 1, 0] });
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();
        if (side === 'l') {
            const cuffRing = makeMesh('orc_ear_cuff_l', new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14), matTrim);
            cuffRing.position.set(sgn * 0.058 * S, 0.022 * S, -0.015 * S);
            cuffRing.rotation.set(0.2, 1.3, 0.3);
            earPivot.add(cuffRing);
        }
    }

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matIvory }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.08 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    // Modular Headgear (Open Combat Helm + Hinged Visor vs Topknot vs Mohawk)
    if (headgearStyle === 'open_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.07, faceOpenHalfWDeg: 52, faceTopElevDeg: 22,
            faceBotElevDeg: -38, chinGuard: false, browPeak: 0.018 * S, crownRidge: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('paladin_helm_shell', helmGeo, matPlate));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.04 * S, 0], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }
        });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: [0, 0.04 * S, 0]
        }), 0.14);
        visorPivot.add(markNamedPart(makeMesh('paladin_helm_visor', visorGeo, matTrim)));
        visorGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.032 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.056 * S),
            evalVinylHeadPoint(L.headH, 180, 68, 0.052 * S),
            evalVinylHeadPoint(L.headH, 180, 32, 0.036 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.022 * S, 0.020 * S, 0.010 * S], 14, 8, {
            profile: 'blade_lock', aspect: 1.9, widthHint: [1, 0, 0]
        });
        const crestMesh = makeMesh('paladin_helm_crest', crestGeo, matTrim);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else if (headgearStyle === 'topknot') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matTrim });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            circletPts.push(evalVinylHeadPoint(L.headH, az, 34, 0.008 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 24, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        const circlet = markNamedPart(makeMesh('paladin_circlet', circletGeo, matTrim));
        circlet.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 34, 0.018 * S);
        const browGem = makeMesh('circlet_gem', makeRoundedBox(0.030 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.3), matGem, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matTrim });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const wardPos = evalVinylHeadPoint(L.headH, -42, 30, 0.010 * S);
        const templeWard = makeMesh('temple_oath_ward', makeRoundedBox(0.048 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
        templeWard.position.set(wardPos[0], L.headH * 0.46 + wardPos[1], wardPos[2]);
        templeWard.rotation.y = -0.68;
        trunk.headPivot.add(templeWard);
    }

    // Arms, Vambraces, Gauntlets & Tiered Articulated Pauldrons
    const rRivet = 0.009 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matLeather, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.90,
            clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matPlate)));
        vambraceGeo.dispose();

        const couter = makeMesh(`elbow_couter_${side}`, makeRoundedBox(0.052 * S, 0.056 * S, 0.042 * S, 0.014 * S, 2, 2.4), matTrim);
        couter.position.set(sgn * 0.038 * S, -0.02 * S, -0.028 * S);
        arm.lowerAttachFrame.add(couter);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPlate, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.44, clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.008 * S });
            arm.upperAttachFrame.add(makeMesh(`shoulder_cop_${side}`, capGeo, matPlate));
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.145 * S * (0.90 + pauldronsTier * 0.10);
            const pH = 0.155 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.7 / pW, 1.5 / pH, { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matPlate));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeCurvedPatch(pW * 1.04, pH * 0.28, 0.030 * S, 2.5 / pW, 1.1 / pH, { oval: 0.55 });
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matTrim);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
            trimMesh.position.set(sgn * (pW * 0.56), -0.020 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            for (const zOff of [-0.036 * S, 0.036 * S]) {
                const rivet = makeMesh(`pauldron_rivet_${side}_${zOff > 0 ? 'f' : 'b'}`, new THREE.SphereGeometry(rRivet, 8, 6), matTrim, false);
                rivet.position.set(sgn * (pW * 0.42), 0.036 * S, zOff);
                pPivot.add(rivet);
            }

            if (pauldronsTier >= 3) {
                const finPts = [
                    [0, 0], [0.068 * S, 0.012 * S], [0.095 * S, 0.072 * S],
                    [0.042 * S, 0.068 * S], [0.012 * S, 0.036 * S]
                ];
                const finGeo = makeBeveledExtrude(finPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
                const fin = makeMesh(`pauldron_crest_${side}`, finGeo, matTrim);
                fin.position.set(sgn * (pW * 0.18), 0.042 * S, 0);
                if (side === 'r') fin.rotation.y = Math.PI;
                pPivot.add(fin);
                finGeo.dispose();

                const stud = makeMesh(`pauldron_gem_${side}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.3), matGem, false);
                stud.position.set(sgn * (pW * 0.38), 0.044 * S, 0);
                pPivot.add(stud);
            }
        }
    }

    // Legs, Cuisses, Knee Poleyns & Armored Sabatons (tightened heavy-plate limits)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-24, 24], y: [-15, 15], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`cuisse_${side}`, cuisseGeo, matPlate));
        cuisseGeo.dispose();

        const poleyn = makeMesh(`knee_poleyn_${side}`, makeRoundedBox(0.068 * S, 0.074 * S, 0.042 * S, 0.016 * S, 2, 2.3), matTrim);
        poleyn.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(poleyn);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matPlate, sole: matLeather, hardware: matTrim }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Skinned Paladin Cape (after outer garment shells, active at pauldronsTier >= 2)
    if (L.hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.11 * S,
            claspMat: matTrim, shoulderStrap: true
        });
    }

    // Standard + Role-Specific Sockets & Analytical Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.95, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.01 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addAutoCollider(animGroup, { name: 'col_orc_paladin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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