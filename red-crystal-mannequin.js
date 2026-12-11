// Asset: red_crystal_mannequin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Faceted red crystal articulated mannequin in vinyl_chibi proportions with brass BJD collars,
// glowing dorsal ruby core, asymmetric crystal shoulder spire, and atelier crest medallion.

export const meta = {
    id: 'red_crystal_mannequin',
    name: 'Red Crystal Mannequin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mannequin', 'crystal', 'ruby', 'atelier', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ruby', options: ['crimson_ruby', 'garnet_noir', 'rose_quartz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'crystal_diadem', options: ['smooth_dome', 'crystal_diadem', 'faceted_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Atelier', values: { colorway: 'crimson_ruby', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'crystal_diadem', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Rose Minimal', values: { colorway: 'rose_quartz', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'smooth_dome', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Ruby', values: { colorway: 'crimson_ruby', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'faceted_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Garnet Resonance', values: { colorway: 'garnet_noir', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'faceted_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Spire', values: { colorway: 'garnet_noir', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'smooth_dome', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ruby_atelier_pedestal', 'crystal_tailor_shears', 'gilded_display_arch', 'prism_focus_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeFaceted,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal, makeTaperedTube,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ruby', 'garnet_noir', 'rose_quartz'], 'crimson_ruby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['smooth_dome', 'crystal_diadem', 'faceted_crown'], 'crystal_diadem');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_ruby: { crystal: '#C9243B', crystalDeep: '#8E1629', obsidian: '#2D313B', velvet: '#68192A', brass: '#D4A24C', core: '#FF3B6B', blush: '#FF7B8E' },
        garnet_noir: { crystal: '#9E1B32', crystalDeep: '#5C1020', obsidian: '#222630', velvet: '#3B1826', brass: '#C79B52', core: '#FF4F7B', blush: '#E06078' },
        rose_quartz: { crystal: '#E35B73', crystalDeep: '#B83650', obsidian: '#3A3E4A', velvet: '#8C2D45', brass: '#E2B86B', core: '#FF6B9D', blush: '#FFA0B0' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_ruby;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.056 * S,
        rMedallion: 0.046 * S
    });

    const matCrystal = makeMat('mat_crystal_body', 'primary_surface', {
        color: pal.crystal, roughness: 0.18, metalness: 0.18,
        hdrMetalness: 0.30, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.10,
        aoBottom: 0.74
    });
    const matCrystalSkin = makeMat('mat_crystal_head', 'organic_skin', {
        color: pal.crystal, roughness: 0.24, metalness: 0.12,
        hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.14,
        aoBottom: 0.78
    });
    const matCrystalDeep = makeMat('mat_crystal_deep', 'secondary_trim', {
        color: pal.crystalDeep, roughness: 0.15, metalness: 0.22,
        hdrClearcoat: 0.78, hdrClearcoatRoughness: 0.09,
        aoBottom: 0.70
    });
    const matObsidian = makeMat('mat_obsidian_frame', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_velvet_trim', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56,
        hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matBlush = makeMat('mat_crystal_blush', 'glass_clear', {
        color: pal.blush, roughness: 0.14, metalness: 0.10
    });
    const matRubyCore = makeMat('mat_ruby_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_atelier_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#24131B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.36, cy);
        ctx.lineTo(cx, cy + rOuter * 0.62);
        ctx.lineTo(cx - rOuter * 0.36, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF0F4';
        ctx.lineWidth = w * 0.02;
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO.01', cx, cy + rOuter * 0.74, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.35, nightEmissive: coreHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ruby;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_crystal_body) matByName.mat_crystal_body.color.set(p.crystal);
        if (matByName.mat_crystal_head) matByName.mat_crystal_head.color.set(p.crystal);
        if (matByName.mat_crystal_deep) matByName.mat_crystal_deep.color.set(p.crystalDeep);
        if (matByName.mat_obsidian_frame) matByName.mat_obsidian_frame.color.set(p.obsidian);
        if (matByName.mat_velvet_trim) matByName.mat_velvet_trim.color.set(p.velvet);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_crystal_blush) matByName.mat_crystal_blush.color.set(p.blush);
        if (matByName.mat_ruby_core) {
            matByName.mat_ruby_core.color.set(c);
            setDayEmissive(matByName.mat_ruby_core, c, 0.28);
            setNightEmissive(matByName.mat_ruby_core, c, 1.45);
        }
    });

    const makeCrystalShardGeo = (rBase, height, sides = 6) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.88, height * 0.08],
            [rBase, height * 0.52],
            [rBase * 0.54, height * 0.82],
            [0, height]
        ], sides);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.16);
    };

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Torso
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.3, 1.0)), 0.14);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matCrystal));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const hipRingGeo = makeRoundedBox(pelvisW + 0.016 * S, 0.024 * S, pelvisD + 0.016 * S, 0.010 * S, 2, 2.4, 1.0);
    const hipRing = makeMesh('pelvis_seam_ring', hipRingGeo, matBrass);
    hipRing.position.set(0, 0.072 * S, 0);
    trunk.hipsPivot.add(hipRing);
    hipRingGeo.dispose();

    const torsoGeo = bakeConvexEdgeHighlight(makeFaceted(torsoSpec.makeTorsoGeo({ tubularSeg: 12, radialSeg: 14 })), 0.15);
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoGeo, matCrystal));
    trunk.torsoPivot.add(torsoMesh);
    torsoGeo.dispose();

    // Conformed Garment Shells (strictly <= 3 stacked shells)
    const corsetGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.58, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.012 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_corset', corsetGeo, matObsidian)));
    corsetGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeFaceted(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S })), 0.16);
    const chestPlate = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matCrystalDeep));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matVelvet));
    beltGeo.dispose();

    // Belt Buckle & Center Ruby
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeCrystalShardGeo(0.018 * S, 0.032 * S, 6);
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matRubyCore, false);
    beltGem.rotation.set(Math.PI * 0.5, 0, 0);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.006 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    // Chest Atelier Medallion + Circle Canvas Decal
    const chestFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rMedallion, -0.012 * S],
        [L.rMedallion, 0.010 * S],
        [L.rMedallion * 0.88, 0.014 * S],
        [0, 0.014 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const medallionBezel = markNamedPart(makeMesh('chest_medallion_bezel', bezelGeo, matBrass));
    medallionBezel.position.set(chestFront[0], trunk.toUpperTorsoY(chestFront[1]), chestFront[2]);
    trunk.upperTorsoHost.add(medallionBezel);
    bezelGeo.dispose();

    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('chest_atelier_decal', medallionBezel, decalCrest, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: trunk.upperTorsoHost
    });

    // Asymmetric Hero Accent 1: Diagonal Tailoring Sash + Chest Brooch + Left Hip Gem Vial
    const sashStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.65, 0.006 * S);
    const sashEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.22, 0.006 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('diagonal_tailor_sash', sashGeo, matVelvet)));
    sashGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.42, 0.012 * S);
    const broochGeo = makeCrystalShardGeo(0.020 * S, 0.044 * S, 6);
    const sashBrooch = makeMesh('sash_ruby_brooch', broochGeo, matBrass, false);
    sashBrooch.rotation.set(Math.PI * 0.42, 0.35, -0.25);
    sashBrooch.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(sashBrooch);
    broochGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.38, 0.014 * S);
    const vialGeo = makeCrystalShardGeo(0.028 * S, 0.085 * S, 6);
    const hipVial = markNamedPart(makeMesh('hip_ruby_vial_l', vialGeo, matCrystalDeep));
    hipVial.rotation.set(0.12, 0, 0.18);
    hipVial.position.set(pouchPos[0], pouchPos[1] - 0.045 * S, pouchPos[2]);
    trunk.torsoPivot.add(hipVial);
    vialGeo.dispose();

    const vialCapGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.024 * S], [0, 0.026 * S]], 10);
    const vialCap = makeMesh('hip_vial_cap_l', vialCapGeo, matBrass, false);
    vialCap.position.set(pouchPos[0], pouchPos[1] + 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(vialCap);
    vialCapGeo.dispose();

    // Dedicated Back-View Detail: Sculpted Obsidian Spine Bridge + Brass Vertebrae + Dorsal Ruby Core
    const backMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.004 * S);
    const spineUpperGeo = makeRoundedBox(0.068 * S, 0.22 * S, 0.032 * S, 0.010 * S, 2, 2.3);
    const spineUpper = markNamedPart(makeMesh('dorsal_spine_plate', spineUpperGeo, matObsidian));
    spineUpper.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backMid[2] - 0.002 * S);
    trunk.upperTorsoHost.add(spineUpper);
    spineUpperGeo.dispose();

    const spineLowerGeo = makeRoundedBox(0.056 * S, 0.14 * S, 0.028 * S, 0.009 * S, 2, 2.3);
    const spineLower = makeMesh('lumbar_spine_plate', spineLowerGeo, matObsidian);
    spineLower.position.set(0, L.torsoH * 0.24, backMid[2] + 0.004 * S);
    trunk.torsoPivot.add(spineLower);
    spineLowerGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const yStud = L.torsoH * (0.20 + i * 0.095);
        const pBack = torsoSpec.evalOuterSurfaceAt(yStud, Math.PI, 0.014 * S);
        const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.018 * S, 8);
        studGeo.rotateX(Math.PI * 0.5);
        const stud = makeMesh(`spine_stud_${i + 1}`, studGeo, matBrass, false);
        stud.position.set(0, yStud, pBack[2]);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.016 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const coreRingGeo = makeLatheProfile([
        [0.032 * S, -0.012 * S], [0.052 * S, -0.012 * S], [0.052 * S, 0.014 * S], [0.032 * S, 0.014 * S], [0.032 * S, -0.012 * S]
    ], 12);
    coreRingGeo.rotateX(Math.PI * 0.5);
    const coreRing = makeMesh('dorsal_core_ring', coreRingGeo, matBrass);
    coreRing.position.set(0, trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] + 0.006 * S);
    trunk.upperTorsoHost.add(coreRing);
    coreRingGeo.dispose();

    const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.044 * S], [0.032 * S, 0], [0, 0.044 * S]
    ], 6)), 0.18);
    corePivot.add(markNamedPart(makeMesh('dorsal_ruby_core', corePrismGeo, matRubyCore)));
    corePrismGeo.dispose();

    // Neck Bridge & Brass Mannequin Collar
    const neckGeo = new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matCrystal);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.38, 0],
        [L.rNeck * 1.46, 0.016 * S],
        [L.rNeck * 1.24, 0.036 * S],
        [0, 0.036 * S]
    ], 16);
    const neckCollar = markNamedPart(makeMesh('neck_brass_collar', collarGeo, matBrass));
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    // Sculpted Crystal Head, Eyes, Morphs & Atelier Seam
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matCrystalSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.crystalDeep, skinMat: matCrystalSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeFaceted(makeRoundedBox(0.034 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.2));
        const blush = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();

        const earBoltGeo = makeLatheProfile([
            [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.026 * S, 0.006 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        earBoltGeo.rotateZ(-sgn * Math.PI * 0.5);
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.004 * S);
        const earBolt = makeMesh(`temple_bolt_${tag}`, earBoltGeo, matBrass, false);
        earBolt.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earBolt);
        earBoltGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matCrystalSkin, lip: matCrystalDeep, nose: matCrystalDeep }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    // Sagittal Brass Mannequin Seam Crest (crown +48 deg to nape 180/-22 deg — clear of face)
    const seamPts = [
        evalVinylHeadPoint(L.headH, 0, 48, 0.005 * S),
        evalVinylHeadPoint(L.headH, 0, 74, 0.007 * S),
        evalVinylHeadPoint(L.headH, 180, 82, 0.007 * S),
        evalVinylHeadPoint(L.headH, 180, 44, 0.007 * S),
        evalVinylHeadPoint(L.headH, 180, 6, 0.006 * S),
        evalVinylHeadPoint(L.headH, 180, -22, 0.004 * S)
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.006 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.006 * S], 18, 8, {
        profile: 'd_trim', widthHint: [1, 0, 0]
    });
    const seamMesh = markNamedPart(makeMesh('head_brass_seam', seamGeo, matBrass));
    seamMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(seamMesh);
    seamGeo.dispose();

    // Headgear Structure Variants
    if (headgearStyle !== 'smooth_dome') {
        const crownGroup = new THREE.Group();
        crownGroup.name = 'crystal_headgear_group';
        crownGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crownGroup);

        const circletPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const elev = Math.abs(az) < 70 ? 46 : 36;
            circletPts.push(evalVinylHeadPoint(L.headH, az, elev, 0.006 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, 0.009 * S, 24, 8, { profile: 'd_trim', closed: true });
        crownGroup.add(markNamedPart(makeMesh('crown_brass_band', circletGeo, matBrass)));
        circletGeo.dispose();

        const shardSpecs = headgearStyle === 'faceted_crown'
            ? [
                { az: 0, el: 50, r: 0.022 * S, h: 0.135 * S, tiltX: -0.22, tiltZ: 0.04, mat: matRubyCore },
                { az: 30, el: 48, r: 0.018 * S, h: 0.105 * S, tiltX: -0.18, tiltZ: -0.24, mat: matCrystalDeep },
                { az: -28, el: 48, r: 0.017 * S, h: 0.095 * S, tiltX: -0.18, tiltZ: 0.22, mat: matCrystalDeep },
                { az: 64, el: 42, r: 0.016 * S, h: 0.088 * S, tiltX: -0.06, tiltZ: -0.38, mat: matCrystal },
                { az: -62, el: 42, r: 0.015 * S, h: 0.082 * S, tiltX: -0.06, tiltZ: 0.36, mat: matCrystal }
            ]
            : [
                { az: 6, el: 50, r: 0.020 * S, h: 0.105 * S, tiltX: -0.24, tiltZ: -0.08, mat: matRubyCore },
                { az: 36, el: 48, r: 0.015 * S, h: 0.076 * S, tiltX: -0.18, tiltZ: -0.28, mat: matCrystalDeep },
                { az: -32, el: 48, r: 0.014 * S, h: 0.068 * S, tiltX: -0.18, tiltZ: 0.25, mat: matCrystalDeep }
            ];

        shardSpecs.forEach((sp, idx) => {
            const pt = evalVinylHeadPoint(L.headH, sp.az, sp.el, -0.008 * S);
            const gShard = makeCrystalShardGeo(sp.r, sp.h, 6);
            const mShard = makeMesh(`crown_shard_${idx + 1}`, gShard, sp.mat);
            mShard.position.set(pt[0], pt[1], pt[2]);
            mShard.rotation.set(sp.tiltX, 0, sp.tiltZ);
            crownGroup.add(mShard);
            gShard.dispose();
        });
    }

    // Skinned Arms, Brass BJD Rings, Crystal Bracers, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCrystal, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const shRingGeo = makeLatheProfile([[0, -0.014 * S], [0.066 * S, -0.014 * S], [0.068 * S, 0.014 * S], [0, 0.014 * S]], 12);
        const shRing = makeMesh(`shoulder_ring_${side}`, shRingGeo, matBrass, false);
        shRing.position.set(0, -0.018 * S, 0);
        arm.upperAttachFrame.add(shRing);
        shRingGeo.dispose();

        const elRingGeo = makeLatheProfile([[0, -0.012 * S], [0.054 * S, -0.012 * S], [0.056 * S, 0.012 * S], [0, 0.012 * S]], 12);
        const elRing = makeMesh(`elbow_ring_${side}`, elRingGeo, matBrass, false);
        elRing.position.set(0, -0.008 * S, 0);
        arm.lowerAttachFrame.add(elRing);
        elRingGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(makeFaceted(makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 10
        })), 0.14);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`crystal_bracer_${side}`, bracerGeo, matObsidian)));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matCrystalDeep, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 })), 0.16);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matCrystalDeep));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.84, 0.018 * S, 0.028 * S, 0.005 * S, 2, 2.3);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass, false);
            trimMesh.position.set(sgn * (pW * 0.32), 0.036 * S, 0);
            trimMesh.rotation.set(0, 0, -sgn * 0.34);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            // Asymmetric Hero Accent 2: Left Shoulder Crystal Cluster (tier 2+) & Grand Spire (tier 3)
            if (side === 'l') {
                const spireCount = pauldronsTier === 3 ? 3 : 2;
                for (let k = 0; k < spireCount; k++) {
                    const gSpire = makeCrystalShardGeo((0.022 - k * 0.004) * S, (0.115 + (pauldronsTier === 3 ? 0.045 : 0) - k * 0.024) * S, 6);
                    const mSpire = makeMesh(`shoulder_spire_l_${k + 1}`, gSpire, k === 0 ? matRubyCore : matCrystal);
                    mSpire.position.set((0.035 + k * 0.022) * S, 0.025 * S, (k === 1 ? -0.024 : 0.016) * S);
                    mSpire.rotation.set((k - 1) * 0.22, 0, -0.32 - k * 0.16);
                    pPivot.add(mSpire);
                    gSpire.dispose();
                }
            } else if (pauldronsTier === 3) {
                const gSpireR = makeCrystalShardGeo(0.019 * S, 0.105 * S, 6);
                const mSpireR = makeMesh('shoulder_spire_r_1', gSpireR, matCrystal);
                mSpireR.position.set(-0.042 * S, 0.024 * S, -0.012 * S);
                mSpireR.rotation.set(-0.14, 0, 0.38);
                pPivot.add(mSpireR);
                gSpireR.dispose();
            }
        }
    }

    // Tier 3 Dorsal Crystal Fins (back-3/4 grand silhouette)
    if (pauldronsTier === 3) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const finGeo = makeCrystalShardGeo(0.028 * S, 0.195 * S, 6);
            const finMesh = markNamedPart(makeMesh(`dorsal_crystal_fin_${tag}`, finGeo, matCrystalDeep));
            finMesh.position.set(sgn * 0.075 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.44);
            finMesh.rotation.set(-0.62, 0, -sgn * 0.36);
            trunk.upperTorsoHost.add(finMesh);
            finGeo.dispose();
        }
    }

    // Skinned Legs, Brass Seam Rings, Faceted Knee Guards & Atelier Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCrystal, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thRingGeo = makeLatheProfile([[0, -0.012 * S], [0.068 * S, -0.012 * S], [0.070 * S, 0.012 * S], [0, 0.012 * S]], 12);
        const thRing = makeMesh(`thigh_ring_${side}`, thRingGeo, matBrass, false);
        thRing.position.set(0, -L.upperLegLen * 0.52, 0);
        leg.upperAttachFrame.add(thRing);
        thRingGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.064 * S, 0.072 * S, 0.036 * S, 0.012 * S, 2, 2.2)), 0.15);
        const kneeCap = makeMesh(`knee_crystal_${side}`, kneeGeo, matCrystalDeep);
        kneeCap.position.set(0, -0.016 * S, 0.044 * S);
        leg.lowerAttachFrame.add(kneeCap);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matObsidian, sole: matVelvet, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard Blind-Plug Sockets + Role Extension Socket
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.08 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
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