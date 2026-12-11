// Asset: obsidian_golem_boss | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'obsidian_golem_boss',
    name: 'Obsidian Golem Boss',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_enemy', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'boss', 'golem', 'obsidian', 'volcanic', 'monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_lord', options: ['magma_lord', 'void_amethyst', 'glacial_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.20, min: 1.06, max: 1.34, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        crystalGrowth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Lord', values: { colorway: 'magma_lord', accentColor: '', buildWidth: 1.20, pauldronsTier: 2, crystalGrowth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Sentinel', values: { colorway: 'magma_lord', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, crystalGrowth: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Void Colossus', values: { colorway: 'void_amethyst', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, crystalGrowth: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Molten Overdrive', values: { colorway: 'magma_lord', accentColor: '#FF6A1A', buildWidth: 1.20, pauldronsTier: 3, crystalGrowth: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Glacial Basalt', values: { colorway: 'glacial_basalt', accentColor: '#00E5FF', buildWidth: 1.13, pauldronsTier: 2, crystalGrowth: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_magma_greathammer', 'volcanic_rune_altar', 'magma_fissure_vfx', 'basalt_boss_arena_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_lord', 'void_amethyst', 'glacial_basalt'], 'magma_lord');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.34, 1.20);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const crystalGrowth = options.crystalGrowth !== undefined ? Boolean(options.crystalGrowth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.30, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, crystalGrowth, nightMode, scale: S });

    const PALETTES = {
        magma_lord: { obsidian: '#282A34', basalt: '#484C5A', trim: '#343844', brass: '#C89444', leather: '#4E3324', core: '#FF5A1F' },
        void_amethyst: { obsidian: '#262336', basalt: '#45405B', trim: '#322E45', brass: '#B89AD4', leather: '#3B2B45', core: '#B54CFF' },
        glacial_basalt: { obsidian: '#26313E', basalt: '#4B5B6B', trim: '#34414E', brass: '#9AB2C6', leather: '#344452', core: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.magma_lord;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.46 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.28 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.47 * S,
        shoulderLocalY: 0.39 * S,
        shoulderHalfW: 0.212 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.104 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.050 * S,
        rNeck: 0.064 * S,
        rCore: 0.068 * S
    });

    const matObsidian = makeMat('mat_golem_obsidian', 'stone_mineral', {
        color: pal.obsidian, roughness: 0.36, metalness: 0.16,
        hdrMetalness: 0.42, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22,
        microKind: 'stone', aoBottom: 0.72
    });
    const matBasalt = makeMat('mat_golem_basalt', 'primary_surface', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', aoBottom: 0.68
    });
    const matTrim = makeMat('mat_golem_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.70, metalness: 0.10,
        microKind: 'stone'
    });
    const matBrass = makeMat('mat_golem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matLeather = makeMat('mat_golem_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather'
    });
    const matCore = makeMat('mat_golem_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.28] });

    const matRuneDecal = makeCanvasDecal('mat_golem_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.31;
            const py = cy + Math.sin(a) * h * 0.31;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy, w * 0.22);
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.25,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_lord;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_golem_obsidian) matByName.mat_golem_obsidian.color.set(p.obsidian);
        if (matByName.mat_golem_basalt) matByName.mat_golem_basalt.color.set(p.basalt);
        if (matByName.mat_golem_trim) matByName.mat_golem_trim.color.set(p.trim);
        if (matByName.mat_golem_brass) matByName.mat_golem_brass.color.set(p.brass);
        if (matByName.mat_golem_leather) matByName.mat_golem_leather.color.set(p.leather);
        if (matByName.mat_golem_core) {
            matByName.mat_golem_core.color.set(cHex);
            setDayEmissive(matByName.mat_golem_core, cHex, 0.45);
            setNightEmissive(matByName.mat_golem_core, cHex, 1.45);
        }
        if (matByName.mat_golem_rune_decal) {
            setDayEmissive(matByName.mat_golem_rune_decal, cHex, 0.30);
            setNightEmissive(matByName.mat_golem_rune_decal, cHex, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.082 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.24 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBasalt);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontSlabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.14 * S, 0.15 * S, 0.042 * S, 0.012 * S, 2, 2.2, 0.84)), 0.14);
    const frontSlab = makeMesh('pelvis_loin_front', frontSlabGeo, matObsidian);
    frontSlab.position.set(0, -0.02 * S, pelvisD * 0.5 + 0.008 * S);
    trunk.hipsPivot.add(frontSlab);
    frontSlabGeo.dispose();

    const backSlabGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, 0.14 * S, 0.040 * S, 0.012 * S, 2, 2.2, 0.86)), 0.14);
    const backSlab = makeMesh('pelvis_loin_back', backSlabGeo, matObsidian);
    backSlab.position.set(0, -0.015 * S, -(pelvisD * 0.5 + 0.008 * S));
    trunk.hipsPivot.add(backSlab);
    backSlabGeo.dispose();

    // Asymmetric hip rune-lantern talisman on left hip
    const talismanGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.095 * S, 0.056 * S, 0.012 * S, 2, 2.2)), 0.12);
    const talismanMesh = markNamedPart(makeMesh('hip_talisman_l', talismanGeo, matBrass));
    talismanMesh.position.set(pelvisW * 0.5 + 0.018 * S, 0.01 * S, 0.03 * S);
    talismanMesh.rotation.z = 0.14;
    trunk.hipsPivot.add(talismanMesh);
    talismanGeo.dispose();

    const talismanCoreGeo = makeFaceted(makeRoundedBox(0.034 * S, 0.046 * S, 0.064 * S, 0.008 * S, 1, 2.0));
    const talismanCore = makeMesh('hip_talisman_core_l', talismanCoreGeo, matCore, false);
    talismanCore.position.set(0, 0, 0);
    talismanMesh.add(talismanCore);
    talismanCoreGeo.dispose();

    // Torso core + sculpted obsidian cuirass + forged waist belt + asymmetric bandolier
    const torsoMesh = markNamedPart(makeMesh('golem_torso', torsoSpec.makeTorsoGeo(), matBasalt));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.38, L.torsoH * 0.96, {
        isArmorPlate: true, clearance: 0.012 * S, thickness: 0.024 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('golem_chest_cuirass', cuirassGeo, matObsidian));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_waist_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.006 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.064 * S, 0.028 * S, 0.010 * S, 2, 2.4), 0.14);
    const buckleMesh = makeMesh('golem_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Asymmetric diagonal rune-leather chest strap (right shoulder -> left hip)
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.92, 0.02 * S],
        [L.torsoW * 0.42, 0.11 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.044 * S, strapThick: 0.016 * S, inBackMountSpace: false }
    );
    const strapMesh = markNamedPart(makeMesh('golem_bandolier_strap', strapGeo, matLeather));
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.48, 0.028 * S);
    const claspGeo = makeRoundedBox(0.048 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.4);
    const claspMesh = makeMesh('golem_bandolier_clasp', claspGeo, matBrass);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.rotation.set(0, -0.45, 0.52);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    // Standard energy core_pivot mounted on upper torso front chest
    const chestFrontPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.014 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestFrontPt[0], trunk.toUpperTorsoY(chestFrontPt[1]), chestFrontPt[2]
    ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    });

    const bezelGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rCore * 1.18, -0.016 * S], [L.rCore * 1.24, 0.004 * S],
        [L.rCore * 1.02, 0.020 * S], [L.rCore * 0.78, 0.014 * S], [0, 0.014 * S]
    ], 12);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('chest_core_bezel', bezelGeo, matBrass));
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const coreCrystalGeo = makeFaceted(makeRoundedBox(L.rCore * 1.15, L.rCore * 1.15, 0.036 * S, 0.014 * S, 2, 2.0));
    const coreCrystal = markNamedPart(makeMesh('chest_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystal.position.set(0, 0, 0.012 * S);
    coreCrystal.rotation.z = Math.PI * 0.25;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    mountSurfaceDecal('chest_core_seal_decal', bezelMesh, matRuneDecal, [L.rCore * 1.65, L.rCore * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: corePivot
    });

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rivGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.2);
        const riv = makeMesh(`chest_core_rivet_${i}`, rivGeo, matBrass, false);
        riv.position.set(Math.cos(ang) * L.rCore * 1.05, Math.sin(ang) * L.rCore * 1.05, 0.014 * S);
        corePivot.add(riv);
        rivGeo.dispose();
    }

    // Dedicated Back-View Focal Anchor: Dorsal Magma Furnace & Obsidian Heat-Fins
    const backPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, -0.010 * S);
    const dorsalHostY = trunk.toUpperTorsoY(backPt[1]);
    const dorsalHousingGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.22 * S, 0.26 * S, 0.095 * S, 0.018 * S, 2, 2.2, 0.88)), 0.14);
    const dorsalHousing = markNamedPart(makeMesh('dorsal_furnace_housing', dorsalHousingGeo, matObsidian));
    dorsalHousing.position.set(0, dorsalHostY, backPt[2] - 0.036 * S);
    trunk.upperTorsoHost.add(dorsalHousing);
    dorsalHousingGeo.dispose();

    const dorsalRecessGeo = makeRecessedPanel(0.15 * S, 0.19 * S, 0.028 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
    const dorsalRecess = makeMesh('dorsal_furnace_recess', dorsalRecessGeo, matTrim);
    dorsalRecess.position.set(0, dorsalHostY, backPt[2] - 0.082 * S);
    trunk.upperTorsoHost.add(dorsalRecess);
    dorsalRecessGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const barGeo = makeRoundedBox(0.105 * S, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.2);
        const bar = makeMesh(`dorsal_magma_vent_${i}`, barGeo, matCore, false);
        bar.position.set(0, dorsalHostY + (i - 1) * 0.052 * S, backPt[2] - 0.084 * S);
        trunk.upperTorsoHost.add(bar);
        barGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.032 * S, 0.22 * S, 0.088 * S, 0.010 * S, 2, 2.1, 0.72)), 0.14);
        const fin = makeMesh(`dorsal_heat_fin_${side}`, finGeo, matBasalt);
        fin.position.set(sgn * 0.118 * S, dorsalHostY + 0.01 * S, backPt[2] - 0.044 * S);
        fin.rotation.set(-0.12, sgn * 0.24, -sgn * 0.12);
        trunk.upperTorsoHost.add(fin);
        finGeo.dispose();

        const boltGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.2);
        const bolt = makeMesh(`dorsal_bolt_${side}`, boltGeo, matBrass, false);
        bolt.position.set(sgn * 0.085 * S, dorsalHostY + 0.095 * S, backPt[2] - 0.082 * S);
        trunk.upperTorsoHost.add(bolt);
        boltGeo.dispose();
    }

    // Sculpted Neck Column & Brass-Bound Gorget Collar
    const neckGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rNeck * 1.12, -0.055 * S], [L.rNeck * 1.02, 0.0],
        [L.rNeck * 0.94, 0.060 * S], [0, 0.060 * S]
    ], 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matBasalt);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rNeck * 1.48, -0.024 * S], [L.rNeck * 1.62, 0.008 * S],
        [L.rNeck * 1.38, 0.032 * S], [L.rNeck * 1.12, 0.028 * S], [0, 0.020 * S]
    ], 12);
    const gorgetMesh = markNamedPart(makeMesh('neck_gorget_collar', gorgetGeo, matBrass));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, Glowing Slit Eyes, Tusked Jaw Morphs & Craggy Obsidian Crown
    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matObsidian));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, scleraColor: '#2A1614',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false,
            showEyelid: true, eyelidColor: pal.obsidian, skinMat: matObsidian
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.20
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matObsidian, nose: matBasalt, lip: matTrim, oralCavity: matCore, teeth: matBrass
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle === 'none' ? 'feral_snout' : 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    const helmCfg = {
        style: 'open_face', expand: 0.018 * S, crownExpand: 0.026 * S, sideExpand: 0.016 * S, backExpand: 0.022 * S,
        wallThick: 0.020 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 22, faceBotElevDeg: -42, browPeak: 0.026 * S
    };
    const browHelmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
    const browHelm = markNamedPart(makeMesh('golem_obsidian_crest_helm', browHelmGeo, matBasalt));
    browHelm.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(browHelm);
    browHelmGeo.dispose();

    // Asymmetric Volcanic Horns (Right full curved horn, Left battle-chipped shorter horn)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'l';
        const hBase = evalVinylHeadPoint(L.headH, sgn * 48, 48, -0.012 * S);
        const hornPts = isChipped
            ? [
                [0, 0, 0],
                [sgn * 0.055 * S, 0.048 * S, 0.015 * S],
                [sgn * 0.088 * S, 0.082 * S, -0.008 * S]
            ]
            : [
                [0, 0, 0],
                [sgn * 0.068 * S, 0.058 * S, 0.022 * S],
                [sgn * 0.118 * S, 0.125 * S, -0.006 * S],
                [sgn * 0.095 * S, 0.188 * S, -0.032 * S]
            ];
        const hornRadii = isChipped
            ? [0.036 * S, 0.026 * S, 0.018 * S]
            : [0.038 * S, 0.028 * S, 0.018 * S, 0.006 * S];
        const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hornPts, hornRadii, 8, 6)), 0.16);
        const hornMesh = markNamedPart(makeMesh(`golem_horn_${side}`, hornGeo, matObsidian));
        hornMesh.position.set(hBase[0], hBase[1] + L.headH * 0.46, hBase[2]);
        trunk.headPivot.add(hornMesh);
        hornGeo.dispose();
    }

    // Crown Dorsal Ridge Plates (Azimuth 180 back-of-head & top crown, safe from face)
    const crownAngles = [
        { az: 180, el: 78, w: 0.042 * S, h: 0.068 * S, d: 0.095 * S, tiltX: -0.22 },
        { az: 180, el: 48, w: 0.048 * S, h: 0.074 * S, d: 0.082 * S, tiltX: -0.58 },
        { az: 180, el: 16, w: 0.044 * S, h: 0.064 * S, d: 0.072 * S, tiltX: -0.92 }
    ];
    for (let i = 0; i < crownAngles.length; i++) {
        const ca = crownAngles[i];
        const pt = evalVinylHeadPoint(L.headH, ca.az, ca.el, 0.016 * S);
        const ridgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(ca.w, ca.h, ca.d, 0.009 * S, 1, 2.0, 0.65)), 0.14);
        const ridgeMesh = makeMesh(`crown_ridge_${i}`, ridgeGeo, matObsidian);
        ridgeMesh.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
        ridgeMesh.rotation.set(ca.tiltX, 0, (rand() - 0.5) * 0.06);
        trunk.headPivot.add(ridgeMesh);
        ridgeGeo.dispose();
    }

    // Skinned Arms, Heavy Stone Gauntlets, Vinyl Mitten Hands & Tiered Articulated Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBasalt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.076 * S, rJoint: 0.064 * S, rEnd: 0.058 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.35, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.008 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_band_${side}`, armBandGeo, matBrass));
        armBandGeo.dispose();

        const gauntletGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.92, clearance: 0.016 * S, flareTop: 0.016 * S, flareBot: 0.010 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntletGeo, matObsidian)));
        gauntletGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.13 * S, 0.082 * S, 0.010 * S, 2, 2.2, 0.85)), 0.14);
        const plateMesh = makeMesh(`gauntlet_slab_${side}`, plateGeo, matBasalt);
        plateMesh.position.set(sgn * 0.068 * S, -L.lowerArmLen * 0.48, 0.008 * S);
        arm.lowerAttachFrame.add(plateMesh);
        plateGeo.dispose();

        const runeStudGeo = makeFaceted(makeRoundedBox(0.022 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.0));
        const runeStud = makeMesh(`gauntlet_rune_${side}`, runeStudGeo, matCore, false);
        runeStud.position.set(sgn * 0.088 * S, -L.lowerArmLen * 0.48, 0.012 * S);
        arm.lowerAttachFrame.add(runeStud);
        runeStudGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matObsidian, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.15
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 38] } : { z: [-38, 8] }
            });
            const pW = 0.155 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.165 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeCurvedPatch(pW, pH, 0.032 * S, 2.4 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.68 })), 0.16);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matObsidian));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.82, 0.022 * S, pH * 0.72, 0.008 * S, 2, 2.3);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass);
            trimMesh.position.set(sgn * (pW * 0.34), 0.044 * S, 0);
            trimMesh.rotation.z = -sgn * 0.44;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const tierGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.085 * S, 0.095 * S, 0.115 * S, 0.014 * S, 1, 2.0, 0.62)), 0.16);
                const tierMesh = makeMesh(`pauldron_crest_${side}`, tierGeo, matBasalt);
                tierMesh.position.set(sgn * (pW * 0.38), 0.088 * S, -0.010 * S);
                tierMesh.rotation.set(-0.14, 0, -sgn * 0.34);
                pPivot.add(tierMesh);
                tierGeo.dispose();

                const spikeGeo = makeLatheProfile([
                    [0, 0], [0.024 * S, 0], [0.016 * S, 0.055 * S], [0.003 * S, 0.105 * S], [0, 0.108 * S]
                ], 6);
                const spikeMesh = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBrass);
                spikeMesh.position.set(sgn * (pW * 0.48), 0.105 * S, 0.012 * S);
                spikeMesh.rotation.z = -sgn * 0.52;
                pPivot.add(spikeMesh);
                spikeGeo.dispose();
            }
        }
    }

    // Skinned Legs, Stone Greaves, Knee Slabs & Heavy Stylized Boots (tightened 30% limitsDeg)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBasalt, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.082 * S, rJoint: 0.068 * S, rEnd: 0.060 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-26, 26], y: [-14, 14], z: side === 'l' ? [-8, 22] : [-22, 8] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 88] }
        });

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.84, clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.010 * S });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matObsidian)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.084 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.2, 0.82)), 0.14);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matBrass);
        kneeMesh.position.set(0, -0.022 * S, 0.068 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matObsidian, sole: matTrim, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Structure Knob: Asymmetric Volcanic Crystal Spires erupting from back, left shoulder & crown
    if (crystalGrowth) {
        const spireSpecs = [
            { name: 'dorsal_crystal_l0', pos: [0.11 * S, dorsalHostY + 0.14 * S, backPt[2] - 0.01 * S], rot: [-0.42, 0.18, -0.34], r: 0.036 * S, h: 0.24 * S, mat: matCore },
            { name: 'dorsal_crystal_l1', pos: [0.16 * S, dorsalHostY + 0.09 * S, backPt[2] - 0.03 * S], rot: [-0.56, 0.28, -0.58], r: 0.026 * S, h: 0.17 * S, mat: matObsidian },
            { name: 'dorsal_crystal_l2', pos: [0.06 * S, dorsalHostY + 0.17 * S, backPt[2] + 0.01 * S], rot: [-0.28, 0.08, -0.16], r: 0.024 * S, h: 0.18 * S, mat: matObsidian },
            { name: 'dorsal_crystal_r0', pos: [-0.10 * S, dorsalHostY + 0.06 * S, backPt[2] - 0.02 * S], rot: [-0.52, -0.24, 0.44], r: 0.028 * S, h: 0.15 * S, mat: matCore },
            { name: 'dorsal_crystal_r1', pos: [-0.14 * S, dorsalHostY - 0.02 * S, backPt[2] - 0.03 * S], rot: [-0.64, -0.32, 0.62], r: 0.022 * S, h: 0.12 * S, mat: matObsidian }
        ];
        for (const sp of spireSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.028 * S], [sp.r * 0.92, -0.028 * S], [sp.r, sp.h * 0.35],
                [sp.r * 0.72, sp.h * 0.78], [0, sp.h]
            ], 6)), 0.18);
            const cMesh = makeMesh(sp.name, cGeo, sp.mat, sp.mat !== matCore);
            cMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            cMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            trunk.upperTorsoHost.add(cMesh);
            cGeo.dispose();
        }

        const crownPt = evalVinylHeadPoint(L.headH, 138, 66, -0.014 * S);
        const crownCrysGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.02 * S], [0.026 * S, -0.02 * S], [0.028 * S, 0.055 * S], [0, 0.13 * S]
        ], 6)), 0.18);
        const crownCrys = makeMesh('crown_crystal_l', crownCrysGeo, matCore, false);
        crownCrys.position.set(crownPt[0], crownPt[1] + L.headH * 0.46, crownPt[2]);
        crownCrys.rotation.set(-0.36, 0.22, -0.28);
        trunk.headPivot.add(crownCrys);
        crownCrysGeo.dispose();
    }

    // Mandatory Humanoid Sockets + Boss Role Extensions
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.95, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.04 * S], [0.22, 0, 0], {
        accepts: ['weapon_melee']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, L.headRz * 0.85], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_golem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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