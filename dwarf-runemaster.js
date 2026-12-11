// Asset: dwarf_runemaster | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: dwarf_veteran | Rig: biped_humanoid (lite_11 / standard_15) + skinned beard braids + core_pivot
// Silhouette: Stocky vinyl chibi runemaster with forged cuirass, braided beard, runic back-tablet & headgear variants

export const meta = {
    id: 'dwarf_runemaster',
    name: 'Dwarf Runemaster',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'rune_caster'],
    sceneTags: ['character', 'dwarf', 'runemaster', 'blacksmith', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironforge_gold', options: ['ironforge_gold', 'frost_rune', 'ember_anvil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.32, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'runic_helm', options: ['runic_helm', 'horned_helm', 'bare_brow'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironforge Runemaster',
            values: { colorway: 'ironforge_gold', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'runic_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Smith',
            values: { colorway: 'ironforge_gold', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bare_brow', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High Thane',
            values: { colorway: 'ember_anvil', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frost Rune Awakened',
            values: { colorway: 'frost_rune', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Uncrowned Forge Lord',
            values: { colorway: 'ember_anvil', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'bare_brow', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['dwarven_rune_warhammer', 'runestone_buckler_shield', 'dwarven_forge_anvil', 'mountain_citadel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb, makeSkinnedTube,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironforge_gold', 'frost_rune', 'ember_anvil'], 'ironforge_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.32, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['runic_helm', 'horned_helm', 'bare_brow'], 'runic_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironforge_gold: {
            tunic: '#2F4F7F', leather: '#5A3A22', steel: '#8B96A4', darkIron: '#3A414A',
            brass: '#D4A24C', stone: '#68717D', skin: '#F0BC9C', hair: '#9A4826', horn: '#E2D2B4', rune: '#00E5FF'
        },
        frost_rune: {
            tunic: '#2D5A6E', leather: '#3F3438', steel: '#A8B8C8', darkIron: '#2F3844',
            brass: '#C9D3DF', stone: '#5F6E7E', skin: '#ECC2A8', hair: '#D9E0E8', horn: '#CBD6E2', rune: '#38F2FF'
        },
        ember_anvil: {
            tunic: '#8F2D38', leather: '#4B2E1E', steel: '#5B626E', darkIron: '#2E323A',
            brass: '#E2A642', stone: '#525056', skin: '#ECA888', hair: '#3B2820', horn: '#D8C29E', rune: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironforge_gold;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.41 * S,
        headRx: 0.215 * S,
        headRz: 0.20 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.62 * S,
        torsoLocalY: 0.075 * S,
        chestLocalY: 0.175 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.215 * S,
        lowerArmLen: 0.205 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.285 * S,
        lowerLegLen: 0.285 * S,
        soleH: 0.048 * S,
        rEye: 0.062 * 0.41 * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.45, metalness: 0.02 });
    const matTunic = makeMat('mat_dwarf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_dwarf_steel', 'primary_surface', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25, microKind: 'metal' });
    const matDarkIron = makeMat('mat_dwarf_iron', 'metal_hardware', { color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matStone = makeMat('mat_dwarf_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matHair = makeMat('mat_dwarf_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.03, aoBottom: 0.72 });
    const matHorn = makeMat('mat_dwarf_horn', 'secondary_trim', { color: pal.horn, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matRune = makeMat('mat_dwarf_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.35,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matRune, { pulseHz: 0.75, pulseAmpRange: [0.82, 1.18] });

    const drawRuneSigil = (ctx, w, h, strokeHex) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = Math.min(w, h) * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242D';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 1.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = strokeHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.64);
        ctx.lineTo(cx, cy + rad * 0.64);
        ctx.moveTo(cx - rad * 0.42, cy - rad * 0.24);
        ctx.lineTo(cx, cy - rad * 0.64);
        ctx.lineTo(cx + rad * 0.42, cy - rad * 0.24);
        ctx.moveTo(cx - rad * 0.38, cy + rad * 0.18);
        ctx.lineTo(cx + rad * 0.38, cy - rad * 0.18);
        ctx.moveTo(cx - rad * 0.32, cy + rad * 0.46);
        ctx.lineTo(cx, cy + rad * 0.16);
        ctx.lineTo(cx + rad * 0.32, cy + rad * 0.46);
        ctx.stroke();
    };

    const matRuneDecal = makeCanvasDecal('mat_dwarf_rune_decal', (ctx, w, h) => drawRuneSigil(ctx, w, h, runeHex), {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.30,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironforge_gold;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dwarf_skin) matByName.mat_dwarf_skin.color.set(p.skin);
        if (matByName.mat_dwarf_tunic) matByName.mat_dwarf_tunic.color.set(p.tunic);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_steel) matByName.mat_dwarf_steel.color.set(p.steel);
        if (matByName.mat_dwarf_iron) matByName.mat_dwarf_iron.color.set(p.darkIron);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_stone) matByName.mat_dwarf_stone.color.set(p.stone);
        if (matByName.mat_dwarf_hair) matByName.mat_dwarf_hair.color.set(p.hair);
        if (matByName.mat_dwarf_horn) matByName.mat_dwarf_horn.color.set(p.horn);
        if (matByName.mat_dwarf_rune) {
            matByName.mat_dwarf_rune.color.set(r);
            setDayEmissive(matByName.mat_dwarf_rune, r, 0.35);
            setNightEmissive(matByName.mat_dwarf_rune, r, 1.45);
        }
        if (matByName.mat_dwarf_rune_decal) {
            setDayEmissive(matByName.mat_dwarf_rune_decal, r, 0.30);
            setNightEmissive(matByName.mat_dwarf_rune_decal, r, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.08, hipFlare: 0.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('dwarf_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dwarf_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('dwarf_chest_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const trimBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.52, {
        isTrimBand: true, thickness: 0.011 * S
    });
    const trimBandMesh = markNamedPart(makeMesh('dwarf_cuirass_trim', trimBandGeo, matBrass));
    trimBandMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(trimBandMesh);
    trimBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.15 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('dwarf_rune_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
    const buckleGem = makeMesh('belt_buckle_rune', buckleGemGeo, matRune, false);
    buckleGem.scale.set(1.0, 1.25, 0.6);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.013 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const medalRingGeo = makeLatheProfile([
        [0, -0.012 * S], [0.050 * S, -0.012 * S], [0.054 * S, 0.0], [0.044 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const medalRing = markNamedPart(makeMesh('chest_rune_medallion', medalRingGeo, matBrass));
    medalRing.rotation.x = Math.PI * 0.5;
    corePivot.add(medalRing);
    medalRingGeo.dispose();

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const coreCrystal = makeMesh('chest_rune_core', coreCrystalGeo, matRune, false);
    coreCrystal.scale.set(1.0, 1.15, 0.65);
    coreCrystal.position.set(0, 0, 0.012 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.36, L.torsoH * 0.90, 0.02 * S],
        [L.torsoW * 0.38, 0.14 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    const bandolierMesh = markNamedPart(makeMesh('dwarf_bandolier_strap', strapGeo, matLeather));
    bandolierMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(bandolierMesh);
    strapGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.60, -0.46, 0.026 * S);
    const vialGeo = makeLatheProfile([
        [0, -0.036 * S], [0.018 * S, -0.030 * S], [0.020 * S, 0.012 * S], [0.012 * S, 0.028 * S], [0, 0.032 * S]
    ], 10);
    const runeVial = makeMesh('bandolier_rune_vial', vialGeo, matRune, false);
    runeVial.position.set(vialPos[0], trunk.toUpperTorsoY(vialPos[1]), vialPos[2]);
    runeVial.rotation.z = 0.42;
    trunk.upperTorsoHost.add(runeVial);
    vialGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.026 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.082 * S, 0.018 * S, 2, 2.4);
    const beltPouch = markNamedPart(makeMesh('belt_rune_pouch_l', pouchGeo, matLeather));
    beltPouch.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    trunk.torsoPivot.add(beltPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_clasp_l', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] - 0.015 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    for (const [tag, xPos, zPos, rotY] of [
        ['l', pelvisW * 0.44, 0.03 * S, Math.PI * 0.36],
        ['r', -pelvisW * 0.44, 0.03 * S, -Math.PI * 0.36],
        ['front', 0, pelvisD * 0.50, 0]
    ]) {
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.105 * S, 0.13 * S, 0.018 * S, 1.8 / S, 0.9 / S, { oval: 0.45 }), 0.10);
        const tasset = makeMesh(`waist_tasset_${tag}`, tassetGeo, tag === 'front' ? matTunic : matSteel);
        tasset.position.set(xPos, -0.02 * S, zPos);
        tasset.rotation.set(-0.16, rotY, 0);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.016 * S);
    const slabPts = [
        [-0.095 * S, -0.145 * S], [0.095 * S, -0.145 * S], [0.125 * S, -0.08 * S],
        [0.125 * S, 0.105 * S], [0.075 * S, 0.165 * S], [-0.075 * S, 0.165 * S],
        [-0.125 * S, 0.105 * S], [-0.125 * S, -0.08 * S]
    ];
    const backSlabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, 0.048 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 }), 0.10);
    const backSlab = markNamedPart(makeMesh('back_runestone_tablet', backSlabGeo, matStone));
    backSlab.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.02 * S), backPos[2] - 0.024 * S);
    trunk.upperTorsoHost.add(backSlab);
    backSlabGeo.dispose();

    mountSurfaceDecal('back_tablet_rune_sigil', backSlab, matRuneDecal, [0.16 * S, 0.16 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (const sgn of [-1, 1]) {
        const braceGeo = makeRoundedBox(0.026 * S, 0.28 * S, 0.056 * S, 0.006 * S, 2, 2.4);
        const brace = makeMesh(`back_tablet_brace_${sgn > 0 ? 'l' : 'r'}`, braceGeo, matBrass);
        brace.position.set(sgn * 0.098 * S, trunk.toUpperTorsoY(backPos[1] + 0.015 * S), backPos[2] - 0.020 * S);
        trunk.upperTorsoHost.add(brace);
        braceGeo.dispose();
    }

    const backCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0));
    const backCrystal = makeMesh('back_tablet_crystal', backCrystalGeo, matRune, false);
    backCrystal.scale.set(0.85, 1.35, 0.75);
    backCrystal.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.19 * S), backPos[2] - 0.024 * S);
    trunk.upperTorsoHost.add(backCrystal);
    backCrystalGeo.dispose();

    const scrollGeo = makeLatheProfile([
        [0, -0.14 * S], [0.032 * S, -0.14 * S], [0.034 * S, -0.11 * S], [0.028 * S, -0.10 * S],
        [0.028 * S, 0.10 * S], [0.034 * S, 0.11 * S], [0.032 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const scrollTube = makeMesh('back_rune_scroll_tube', scrollGeo, matLeather);
    scrollTube.rotation.set(0, 0, Math.PI * 0.5 - 0.18);
    scrollTube.position.set(0.015 * S, trunk.toUpperTorsoY(backPos[1] - 0.14 * S), backPos[2] - 0.032 * S);
    trunk.upperTorsoHost.add(scrollTube);
    scrollGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, -0.022 * S], [0.112 * S, -0.022 * S], [0.118 * S, 0.0], [0.088 * S, 0.024 * S], [0.064 * S, 0.024 * S], [0, 0.018 * S]
    ], 18);
    const gorgetMesh = makeMesh('neck_gorget_collar', gorgetGeo, matBrass);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('dwarf_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: runeHex, showLash: roleProfile.showLash, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -L.rEye * 0.22
        });

        const browPts = [
            evalVinylHeadPoint(L.headH, sgn * 10, 10, 0.010 * S),
            evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.014 * S),
            evalVinylHeadPoint(L.headH, sgn * 36, 10, 0.008 * S)
        ].map(([x, y, z]) => [x, y + L.headH * 0.46, z]);
        const browGeo = makeTaperedTube(browPts, [0.013 * S, 0.017 * S, 0.010 * S], 8, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair));
        browGeo.dispose();
    }

    const beardGeo = makeLatheProfile([
        [0, -0.165 * S], [0.048 * S, -0.150 * S], [0.095 * S, -0.105 * S],
        [0.128 * S, -0.045 * S], [0.132 * S, 0.025 * S], [0.088 * S, 0.055 * S], [0, 0.055 * S]
    ], 16, [1.18, 1.0, 0.86]);
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matHair));
    beardMain.position.set(0, L.headH * 0.14, L.headRz * 0.62);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const extraBeardMeshes = [{ mesh: beardMain, partRole: 'beard' }];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const stachePts = [
            [sgn * 0.014 * S, L.headH * 0.26, L.headRz * 0.96],
            [sgn * 0.068 * S, L.headH * 0.24, L.headRz * 0.92],
            [sgn * 0.124 * S, L.headH * 0.19, L.headRz * 0.78],
            [sgn * 0.142 * S, L.headH * 0.15, L.headRz * 0.64]
        ];
        const stacheGeo = makeTaperedTube(stachePts, [0.024 * S, 0.026 * S, 0.020 * S, 0.011 * S], 10, 8);
        const stacheMesh = makeMesh(`dwarf_mustache_${side}`, stacheGeo, matHair);
        trunk.headPivot.add(stacheMesh);
        stacheGeo.dispose();
        extraBeardMeshes.push({ mesh: stacheMesh, partRole: 'beard' });

        const braidPivot = makeBonePivot(`braid_${side}_pivot`, trunk.headPivot, [sgn * 0.056 * S, L.headH * 0.10, L.headRz * 0.84], {
            role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 36], z: [-24, 24] }
        });
        const braidPts = [
            [0, 0, 0],
            [sgn * 0.012 * S, -0.072 * S, 0.016 * S],
            [sgn * 0.018 * S, -0.148 * S, 0.022 * S],
            [sgn * 0.014 * S, -0.215 * S, 0.012 * S]
        ];
        const braidRig = makeSkinnedTube(`dwarf_braid_${side}`, braidPts, [0.028 * S, 0.025 * S, 0.022 * S, 0.013 * S], matHair, {
            boneCount: 2, bonePrefix: `braid_${side}`, parent: braidPivot, tubularSeg: 10, radialSeg: 8
        });
        for (const b of braidRig.bones) {
            registerJoint(b, { role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-16, 30], z: [-20, 20] } });
        }
        const claspGeo = makeLatheProfile([
            [0, -0.022 * S], [0.025 * S, -0.022 * S], [0.029 * S, 0.0], [0.025 * S, 0.022 * S], [0, 0.022 * S]
        ], 12);
        const claspMesh = makeMesh(`braid_clasp_${side}`, claspGeo, matBrass);
        claspMesh.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.025 * S, braidRig.tipLocalPos[2]);
        braidRig.tipBone.add(claspMesh);
        claspGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line', extraFeatureMeshes: extraBeardMeshes
    });

    if (headgearStyle === 'bare_brow') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { showCap: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 28, 0.012 * S);
            circletPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.015 * S, 24, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('dwarf_rune_circlet', circletGeo, matBrass)));
        circletGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 30, 0.018 * S);
        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
        const browGem = makeMesh('circlet_rune_gem', browGemGeo, matRune, false);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.13, sideExpand: 1.12, backExpand: 1.13,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 20,
            cheekDropDeg: 24, browPeak: 0.014 * S, crownRidge: 0.024 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('dwarf_runic_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const nasalPt = evalVinylHeadPoint(L.headH, 0, 8, 0.036 * S);
        const nasalGeo = makeRoundedBox(0.032 * S, 0.095 * S, 0.020 * S, 0.006 * S, 2, 2.4);
        const nasalGuard = makeMesh('helm_nasal_guard', nasalGeo, matBrass);
        nasalGuard.position.set(nasalPt[0], nasalPt[1] + L.headH * 0.46, nasalPt[2]);
        trunk.headPivot.add(nasalGuard);
        nasalGeo.dispose();

        const crownGemPt = evalVinylHeadPoint(L.headH, 0, 32, 0.044 * S);
        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
        const crownGem = makeMesh('helm_crown_rune', crownGemGeo, matRune, false);
        crownGem.scale.set(0.95, 1.25, 0.7);
        crownGem.position.set(crownGemPt[0], crownGemPt[1] + L.headH * 0.46, crownGemPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();

        if (headgearStyle === 'horned_helm') {
            for (const sgn of [-1, 1]) {
                const side = sgn > 0 ? 'l' : 'r';
                const basePt = evalVinylHeadPoint(L.headH, sgn * 84, 34, 0.014 * S);
                const by = basePt[1] + L.headH * 0.46;
                const hornPts = [
                    [basePt[0], by, basePt[2]],
                    [basePt[0] + sgn * 0.068 * S, by + 0.032 * S, basePt[2] + 0.012 * S],
                    [basePt[0] + sgn * 0.118 * S, by + 0.098 * S, basePt[2] + 0.034 * S],
                    [basePt[0] + sgn * 0.105 * S, by + 0.165 * S, basePt[2] + 0.048 * S]
                ];
                const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.026 * S, 0.018 * S, 0.006 * S], 12, 10);
                trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${side}`, hornGeo, matHorn)));
                hornGeo.dispose();

                const ringGeo = makeLatheProfile([
                    [0, -0.016 * S], [0.038 * S, -0.016 * S], [0.042 * S, 0.0], [0.038 * S, 0.016 * S], [0, 0.016 * S]
                ], 12);
                const hornRing = makeMesh(`helm_horn_collar_${side}`, ringGeo, matBrass);
                hornRing.rotation.z = sgn * Math.PI * 0.42;
                hornRing.position.set(basePt[0] + sgn * 0.016 * S, by + 0.008 * S, basePt[2]);
                trunk.headPivot.add(hornRing);
                ringGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.68, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_cuff_${side}`, bicepCuffGeo, matLeather));
        bicepCuffGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matSteel)));
        bracerGeo.dispose();

        const studGeo = makeRoundedBox(0.022 * S, 0.052 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const bracerStud = makeMesh(`bracer_trim_${side}`, studGeo, matBrass);
        bracerStud.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.48, 0.012 * S);
        arm.lowerAttachFrame.add(bracerStud);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 38] } : { z: [-38, 10] }
            });
            const pW = 0.132 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 1.04, pH * 0.24, 0.026 * S, 2.5 / Math.max(0.05, pW), 0.5 / Math.max(0.05, pH), { oval: 0.35 });
            const pTrim = makeMesh(`pauldron_rim_${side}`, pTrimGeo, matBrass);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pTrim.position.set(sgn * (pW * 0.38), -0.008 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
                const crest = makeMesh(`pauldron_rune_crest_${side}`, crestGeo, matRune, false);
                crest.scale.set(0.85, 1.35, 0.85);
                crest.position.set(sgn * (pW * 0.36), 0.058 * S, 0);
                pPivot.add(crest);
                crestGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 96] }
        });

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.072 * S, 0.032 * S, 0.014 * S, 2, 2.5), 0.10);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matSteel);
        kneePad.position.set(0, -0.022 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.13 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.03 * S], [0, 0, 0], {
        accepts: ['weapon_melee', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [-pelvisW * 0.54, 0.02 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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