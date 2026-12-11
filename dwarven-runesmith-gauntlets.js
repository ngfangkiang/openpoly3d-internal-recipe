// Asset: dwarven_runesmith_gauntlets | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: dwarf_veteran | Archetype: humanoid_character | Rig: biped_humanoid
// Features: Oversized Mechanical Gauntlets, Dorsal Steam-Rune Boiler, Twin Skinned Braids, Modular Forge Helm

export const meta = {
    id: 'dwarven_runesmith_gauntlets',
    name: 'Dwarven Runesmith with Mechanical Gauntlets',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'blacksmith', 'runesmith', 'steampunk', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironforge_brass', options: ['ironforge_brass', 'obsidian_ember', 'frost_mithril'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.06, max: 1.34, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_forge_helm', options: ['horned_forge_helm', 'goggles_brow', 'bare_veteran'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironforge Runesmith',
            values: { colorway: 'ironforge_brass', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'horned_forge_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Smith',
            values: { colorway: 'ironforge_brass', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'bare_veteran', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Forgelord',
            values: { colorway: 'obsidian_ember', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'horned_forge_helm', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Forge Night',
            values: { colorway: 'obsidian_ember', accentColor: '#FF6B2B', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'goggles_brow', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mithril Artificer',
            values: { colorway: 'frost_mithril', accentColor: '#00E5FF', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'goggles_brow', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['runic_forge_warhammer', 'dwarven_steam_pack', 'anvil_runeforge_station', 'dwarven_mountain_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironforge_brass', 'obsidian_ember', 'frost_mithril'], 'ironforge_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_forge_helm', 'goggles_brow', 'bare_veteran'], 'horned_forge_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironforge_brass: {
            tunic: '#6E2E2B', leather: '#5A3A22', iron: '#434B56', brass: '#D4A24C',
            skin: '#EEBA98', hair: '#9A4424', stone: '#363C44', horn: '#E2D4BA', rune: '#FF9E2C'
        },
        obsidian_ember: {
            tunic: '#323640', leather: '#3B2820', iron: '#2A303A', brass: '#C87D3A',
            skin: '#E6B292', hair: '#3B2820', stone: '#23272F', horn: '#C9B99F', rune: '#FF5A2B'
        },
        frost_mithril: {
            tunic: '#2C4D72', leather: '#493A32', iron: '#7F8FA0', brass: '#D8C282',
            skin: '#F2C6AA', hair: '#C9C4BC', stone: '#3E4652', horn: '#E8EDF2', rune: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironforge_brass;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.215 * S,
        lowerArmLen: 0.225 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S,
        boilerZ: -(0.255 * 0.5 + 0.088) * S,
        boilerY: 0.29 * S,
        rBoiler: 0.072 * S,
        boilerLen: 0.25 * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.45, metalness: 0.02 });
    const matTunic = makeMat('mat_dwarf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_dwarf_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matHair = makeMat('mat_dwarf_hair', 'secondary_trim', { color: pal.hair, roughness: 0.52, metalness: 0.04, aoBottom: 0.72 });
    const matStone = makeMat('mat_dwarf_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matHorn = makeMat('mat_dwarf_horn', 'stone_mineral', { color: pal.horn, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matGlass = makeMat('mat_dwarf_glass', 'glass_clear', {
        color: '#9BE0FF', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matRune = makeMat('mat_dwarf_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.32,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matChestRuneDecal = makeCanvasDecal('mat_chest_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#232832';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx, cy + rOuter * 0.62);
        ctx.moveTo(cx - rOuter * 0.36, cy - rOuter * 0.24);
        ctx.lineTo(cx, cy - rOuter * 0.56);
        ctx.lineTo(cx + rOuter * 0.36, cy - rOuter * 0.24);
        ctx.moveTo(cx - rOuter * 0.34, cy + rOuter * 0.24);
        ctx.lineTo(cx + rOuter * 0.34, cy - rOuter * 0.10);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.30,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_boiler_gauge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rDial = w * 0.45;
        ctx.fillStyle = '#FFF5E0';
        ctx.beginPath();
        ctx.arc(cx, cy, rDial, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A2E24';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = (-Math.PI * 0.78) + (i / 8) * (Math.PI * 1.56);
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2E333B';
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rDial * 0.64, cy + Math.sin(a) * rDial * 0.64);
            ctx.lineTo(cx + Math.cos(a) * rDial * 0.86, cy + Math.sin(a) * rDial * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rDial * 0.52, cy - rDial * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(cx, cy, rDial * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.12 });

    const matScarDecal = makeCanvasDecal('mat_brow_scar_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#A8624D';
        ctx.lineWidth = w * 0.09;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.18);
        ctx.lineTo(w * 0.70, h * 0.82);
        ctx.stroke();
        ctx.strokeStyle = '#D2927A';
        ctx.lineWidth = w * 0.035;
        for (let i = 0; i < 3; i++) {
            const t = 0.30 + i * 0.20;
            const px = w * (0.30 + 0.40 * t);
            const py = h * (0.18 + 0.64 * t);
            ctx.beginPath();
            ctx.moveTo(px - w * 0.09, py + h * 0.05);
            ctx.lineTo(px + w * 0.09, py - h * 0.05);
            ctx.stroke();
        }
    }, { size: 128, roughness: 0.55, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironforge_brass;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dwarf_tunic) matByName.mat_dwarf_tunic.color.set(p.tunic);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_iron) matByName.mat_dwarf_iron.color.set(p.iron);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_hair) matByName.mat_dwarf_hair.color.set(p.hair);
        if (matByName.mat_dwarf_stone) matByName.mat_dwarf_stone.color.set(p.stone);
        if (matByName.mat_dwarf_horn) matByName.mat_dwarf_horn.color.set(p.horn);
        if (matByName.mat_dwarf_rune) {
            matByName.mat_dwarf_rune.color.set(r);
            setDayEmissive(matByName.mat_dwarf_rune, r, 0.32);
            setNightEmissive(matByName.mat_dwarf_rune, r, 1.55);
        }
        if (matByName.mat_chest_rune_decal) {
            setDayEmissive(matByName.mat_chest_rune_decal, r, 0.18);
            setNightEmissive(matByName.mat_chest_rune_decal, r, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.04, hipFlare: 0.08
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_forge_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const apronGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.23 * S, 0.016 * S, {
        centered: false, topWidthRatio: 0.92, bottomWidthRatio: 1.08, wrapCurvX: 1.2, curveZ: 0.025 * S
    });
    const apronFront = makeMesh('forge_apron_front', apronGeo, matLeather);
    apronFront.position.set(0, 0.095 * S, torsoSpec.evalOuterAtY(0.08 * S, 0.006 * S).rz);
    trunk.hipsPivot.add(apronFront);
    apronGeo.dispose();

    for (const sgn of [-1, 1]) {
        const rivet = makeMesh(`apron_rivet_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8), matBrass);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(sgn * 0.085 * S * buildWidth, -0.09 * S, torsoSpec.evalOuterAtY(0.08 * S, 0.012 * S).rz);
        trunk.hipsPivot.add(rivet);
    }

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const buckleFrame = makeMesh('forge_belt_buckle', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('forge_belt_rune', buckleGemGeo, matRune);
    buckleGem.rotation.z = Math.PI * 0.25;
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.42, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.52, 0.010 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('runesmith_bandolier', strapGeo, matLeather));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.48, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.084 * S, 0.016 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_tool_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0] + 0.020 * S, pouchPos[1] - 0.015 * S, pouchPos[2]);
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4), matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.054 * S, pouchPos[1] - 0.008 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const medRingGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.016 * S], [0.046 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const medRing = markNamedPart(makeMesh('chest_rune_bezel', medRingGeo, matBrass));
    medRing.rotation.x = Math.PI * 0.5;
    corePivot.add(medRing);
    medRingGeo.dispose();

    mountSurfaceDecal('chest_rune_sigil', medRing, matChestRuneDecal, [0.082 * S, 0.082 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: corePivot
    });

    const boilerGroupY = trunk.toUpperTorsoY(L.boilerY);
    const boilerGeo = makeLatheProfile([
        [0, -L.boilerLen * 0.5],
        [L.rBoiler * 0.78, -L.boilerLen * 0.5],
        [L.rBoiler, -L.boilerLen * 0.42],
        [L.rBoiler, L.boilerLen * 0.42],
        [L.rBoiler * 0.78, L.boilerLen * 0.5],
        [0, L.boilerLen * 0.5]
    ], 18);
    const boilerMesh = markNamedPart(makeMesh('dorsal_steam_boiler', boilerGeo, matIron));
    boilerMesh.rotation.z = Math.PI * 0.5;
    boilerMesh.position.set(0, boilerGroupY, L.boilerZ);
    trunk.upperTorsoHost.add(boilerMesh);
    boilerGeo.dispose();

    const cradleGeo = makeRoundedBox(L.boilerLen * 0.84, L.rBoiler * 1.45, 0.095 * S, 0.016 * S, 2, 2.4);
    const cradleMesh = makeMesh('boiler_mount_cradle', cradleGeo, matIron);
    cradleMesh.position.set(0, boilerGroupY, L.boilerZ + 0.062 * S);
    trunk.upperTorsoHost.add(cradleMesh);
    cradleGeo.dispose();

    for (const sgn of [-1, 1]) {
        const capBand = makeMesh(`boiler_band_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rBoiler + 0.008 * S, L.rBoiler + 0.008 * S, 0.026 * S, 16), matBrass);
        capBand.rotation.z = Math.PI * 0.5;
        capBand.position.set(sgn * L.boilerLen * 0.34, boilerGroupY, L.boilerZ);
        trunk.upperTorsoHost.add(capBand);

        const stackH = 0.135 * S;
        const stackGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, stackH * 0.72],
            [0.030 * S, stackH * 0.84], [0.026 * S, stackH], [0, stackH]
        ], 12);
        const stackMesh = makeMesh(`boiler_chimney_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matBrass);
        stackMesh.position.set(sgn * L.boilerLen * 0.30, boilerGroupY + L.rBoiler * 0.65, L.boilerZ - 0.010 * S);
        stackMesh.rotation.x = -0.14;
        trunk.upperTorsoHost.add(stackMesh);
        stackGeo.dispose();

        const conduitPts = [
            [sgn * L.boilerLen * 0.44, boilerGroupY + 0.015 * S, L.boilerZ + 0.012 * S],
            [sgn * (L.shoulderHalfW * 0.84), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), L.boilerZ * 0.45],
            [sgn * (L.shoulderHalfW * 0.92), trunk.toUpperTorsoY(L.shoulderLocalY - 0.015 * S), -0.015 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, [0.016 * S, 0.014 * S, 0.013 * S], 12, 8);
        trunk.upperTorsoHost.add(makeMesh(`gauntlet_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matBrass));
        conduitGeo.dispose();
    }

    const coreTubeGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, L.boilerLen * 0.46, 12);
    const coreTube = makeMesh('boiler_rune_core', coreTubeGeo, matRune);
    coreTube.rotation.z = Math.PI * 0.5;
    coreTube.position.set(0, boilerGroupY - 0.010 * S, L.boilerZ - L.rBoiler * 0.72);
    trunk.upperTorsoHost.add(coreTube);
    coreTubeGeo.dispose();

    const coreGlassGeo = new THREE.CylinderGeometry(0.029 * S, 0.029 * S, L.boilerLen * 0.48, 12);
    const coreGlass = makeMesh('boiler_rune_glass', coreGlassGeo, matGlass, false);
    coreGlass.rotation.z = Math.PI * 0.5;
    coreGlass.position.set(0, boilerGroupY - 0.010 * S, L.boilerZ - L.rBoiler * 0.72);
    trunk.upperTorsoHost.add(coreGlass);
    coreGlassGeo.dispose();

    const dialHousingGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.034 * S, 0.018 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const dialHousing = makeMesh('boiler_pressure_dial', dialHousingGeo, matBrass);
    dialHousing.rotation.x = -Math.PI * 0.5;
    dialHousing.position.set(0, boilerGroupY + L.rBoiler * 0.52, L.boilerZ - L.rBoiler * 0.65);
    trunk.upperTorsoHost.add(dialHousing);
    dialHousingGeo.dispose();

    mountSurfaceDecal('boiler_dial_face', dialHousing, matGaugeDecal, [0.052 * S, 0.052 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.094 * S, 0.038 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]
    ], 16);
    const collarMesh = makeMesh('forge_gorget_collar', collarGeo, matIron);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.066 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const browPos = evalVinylHeadPoint(L.headH, sgn * 22, 9, 0.012 * S);
        const browGeo = makeRoundedBox(0.072 * S, 0.026 * S, 0.030 * S, 0.010 * S, 2, 2.4);
        const browMesh = makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair);
        browMesh.position.set(browPos[0], L.headH * 0.46 + browPos[1], browPos[2]);
        browMesh.rotation.set(0.08, sgn * 0.28, -sgn * 0.18);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    mountSurfaceDecal('veteran_brow_scar', headMesh, matScarDecal, [0.048 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.056 * S, 0.064 * S], conformToSurface: 'auto', parent: trunk.headPivot
    });

    const beardCorePts = [
        [0, L.headH * 0.24, L.headRz * 0.80],
        [0, L.headH * 0.02, L.headRz * 0.94],
        [0, -L.headH * 0.22, L.headRz * 0.86],
        [0, -L.headH * 0.42, L.headRz * 0.66]
    ];
    const beardMainGeo = makeTaperedTube(beardCorePts, [0.095 * S, 0.118 * S, 0.088 * S, 0.042 * S], 14, 10, {
        profile: 'd_trim', aspect: 0.68, normalHint: [0, 0, 1]
    });
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardMainGeo, matHair));
    trunk.headPivot.add(beardMain);
    beardMainGeo.dispose();

    const beardRing = makeMesh('beard_center_clasp', new THREE.CylinderGeometry(0.048 * S, 0.044 * S, 0.030 * S, 10), matBrass);
    beardRing.position.set(0, -L.headH * 0.28, L.headRz * 0.78);
    beardRing.rotation.x = 0.24;
    trunk.headPivot.add(beardRing);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stachePts = [
            [sgn * 0.015 * S, L.headH * 0.27, L.headRz * 0.96],
            [sgn * 0.092 * S, L.headH * 0.25, L.headRz * 0.92],
            [sgn * 0.155 * S, L.headH * 0.19, L.headRz * 0.70]
        ];
        const stacheGeo = makeTaperedTube(stachePts, [0.032 * S, 0.036 * S, 0.016 * S], 10, 8);
        trunk.headPivot.add(makeMesh(`dwarf_mustache_${tag}`, stacheGeo, matHair));
        stacheGeo.dispose();

        const braidPts = [
            [sgn * 0.095 * S, L.headH * 0.14, L.headRz * 0.76],
            [sgn * 0.125 * S, -L.headH * 0.08, L.headRz * 0.80],
            [sgn * 0.135 * S, -L.headH * 0.34, L.headRz * 0.70]
        ];
        const braidRig = makeSkinnedTube(`beard_braid_${tag}`, braidPts, [0.038 * S, 0.034 * S, 0.022 * S], matHair, {
            boneCount: 2, bonePrefix: `braid_${tag}`, parent: trunk.headPivot, tubularSeg: 12, radialSeg: 8
        });
        registerJoint(braidRig.bones[0], {
            role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 32], z: [-22, 22] }
        });
        const braidClasp = makeMesh(`braid_clasp_${tag}`, new THREE.CylinderGeometry(0.028 * S, 0.026 * S, 0.028 * S, 10), matBrass);
        braidClasp.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.028 * S, braidRig.tipLocalPos[2]);
        braidRig.tipBone.add(braidClasp);
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
    });

    if (headgearStyle === 'horned_forge_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.07, crownExpand: 1.12, sideExpand: 1.09, backExpand: 1.09,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, browPeak: 0.024 * S, browOverhang: 0.018 * S, crownRidge: 0.024 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('dwarven_forge_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPos = evalVinylHeadPoint(L.headH, 0, 44, 0.032 * S);
        const crestPlate = makeMesh('helm_rune_crest', makeRoundedBox(0.052 * S, 0.068 * S, 0.024 * S, 0.008 * S, 2, 2.4), matBrass);
        crestPlate.position.set(crestPos[0], L.headH * 0.46 + crestPos[1], crestPos[2]);
        crestPlate.rotation.x = -0.58;
        trunk.headPivot.add(crestPlate);

        const crestGem = makeMesh('helm_crest_rune', makeRoundedBox(0.022 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.4), matRune);
        crestGem.position.set(0, 0, 0.010 * S);
        crestPlate.add(crestGem);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hBase = evalVinylHeadPoint(L.headH, sgn * 76, 36, 0.012 * S);
            const hornPts = [
                [hBase[0], L.headH * 0.46 + hBase[1], hBase[2]],
                [hBase[0] + sgn * 0.095 * S, L.headH * 0.46 + hBase[1] + 0.032 * S, hBase[2] + 0.036 * S],
                [hBase[0] + sgn * 0.135 * S, L.headH * 0.46 + hBase[1] + 0.135 * S, hBase[2] + 0.072 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.034 * S, 0.024 * S, 0.007 * S], 12, 10);
            trunk.headPivot.add(makeMesh(`helm_horn_${tag}`, hornGeo, matHorn));
            hornGeo.dispose();

            const hCollar = makeMesh(`helm_horn_collar_${tag}`, new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.026 * S, 10), matBrass);
            hCollar.position.set(hBase[0] + sgn * 0.012 * S, L.headH * 0.46 + hBase[1] + 0.004 * S, hBase[2] + 0.004 * S);
            hCollar.rotation.z = -sgn * 1.24;
            trunk.headPivot.add(hCollar);
        }
    } else if (headgearStyle === 'goggles_brow') {
        const hairFull = buildStylizedHairstyle(L.headH, 'short_crop', matHair);
        hairFull.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairFull.group);

        const strapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.020 * S);
            strapPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const gStrapGeo = makeTaperedTube(strapPts, 0.016 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('goggles_leather_strap', gStrapGeo, matLeather));
        gStrapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gPos = evalVinylHeadPoint(L.headH, sgn * 24, 28, 0.022 * S);
            const rGog = (sgn > 0 ? 0.052 : 0.046) * S;
            const cupGeo = makeLatheProfile([
                [0, 0], [rGog, 0], [rGog, 0.036 * S], [rGog * 0.82, 0.040 * S], [0, 0.040 * S]
            ], 14);
            const cupMesh = markNamedPart(makeMesh(`forge_goggle_cup_${tag}`, cupGeo, matBrass));
            cupMesh.position.set(gPos[0], L.headH * 0.46 + gPos[1], gPos[2]);
            cupMesh.rotation.set(Math.PI * 0.5 - 0.42, 0, -sgn * 0.28);
            trunk.headPivot.add(cupMesh);
            cupGeo.dispose();

            const lensMesh = makeMesh(`forge_goggle_lens_${tag}`, new THREE.CylinderGeometry(rGog * 0.78, rGog * 0.78, 0.008 * S, 14), matGlass, false);
            lensMesh.position.set(0, 0.037 * S, 0);
            cupMesh.add(lensMesh);
        }
    } else {
        const hairMohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hairMohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairMohawk.group);

        const bandPos = evalVinylHeadPoint(L.headH, 0, 30, 0.018 * S);
        const runePin = makeMesh('brow_rune_pin', makeRoundedBox(0.046 * S, 0.038 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass);
        runePin.position.set(bandPos[0], L.headH * 0.46 + bandPos[1], bandPos[2]);
        runePin.rotation.x = -0.46;
        trunk.headPivot.add(runePin);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.058 * S, rEnd: 0.054 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.80, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`upper_arm_guard_${side}`, upperCuffGeo, matLeather));
        upperCuffGeo.dispose();

        const gauntCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.96, clearance: 0.026 * S, flareTop: 0.018 * S, flareBot: 0.022 * S
        });
        const gauntCuff = markNamedPart(makeMesh(`mech_gauntlet_shell_${side}`, gauntCuffGeo, matIron));
        arm.lowerAttachFrame.add(gauntCuff);
        gauntCuffGeo.dispose();

        const collarRimGeo = new THREE.CylinderGeometry(0.088 * S, 0.084 * S, 0.024 * S, 14);
        const collarRim = makeMesh(`gauntlet_elbow_ring_${side}`, collarRimGeo, matBrass);
        collarRim.position.set(0, -0.024 * S, 0);
        arm.lowerAttachFrame.add(collarRim);
        collarRimGeo.dispose();

        const wristRimGeo = new THREE.CylinderGeometry(0.088 * S, 0.092 * S, 0.026 * S, 14);
        const wristRim = makeMesh(`gauntlet_wrist_ring_${side}`, wristRimGeo, matBrass);
        wristRim.position.set(0, -(L.lowerArmLen - 0.024 * S), 0);
        arm.lowerAttachFrame.add(wristRim);
        wristRimGeo.dispose();

        const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.040 * S, 0.026 * S, 0.45), 0.016 * S, 0.003 * S, { axis: 'x' }), 0.10);
        const gearMesh = markNamedPart(makeMesh(`gauntlet_gear_${side}`, gearGeo, matBrass));
        gearMesh.position.set(sgn * 0.084 * S, -0.056 * S, 0);
        arm.lowerAttachFrame.add(gearMesh);
        gearGeo.dispose();

        makeStrutBetween(
            `gauntlet_piston_a_${side}`,
            [sgn * 0.072 * S, -0.036 * S, 0.036 * S],
            [sgn * 0.074 * S, -(L.lowerArmLen - 0.028 * S), 0.042 * S],
            [0.011 * S, 0.009 * S],
            matBrass,
            { embed: 0.012 * S, radialSeg: 8, parent: arm.lowerAttachFrame }
        );
        makeStrutBetween(
            `gauntlet_piston_b_${side}`,
            [sgn * 0.072 * S, -0.036 * S, -0.036 * S],
            [sgn * 0.074 * S, -(L.lowerArmLen - 0.028 * S), -0.042 * S],
            [0.011 * S, 0.009 * S],
            matBrass,
            { embed: 0.012 * S, radialSeg: 8, parent: arm.lowerAttachFrame }
        );

        const runeStripGeo = makeRoundedBox(0.022 * S, L.lowerArmLen * 0.56, 0.026 * S, 0.006 * S, 2, 2.4);
        const runeStrip = makeMesh(`gauntlet_rune_core_${side}`, runeStripGeo, matRune);
        runeStrip.position.set(sgn * 0.082 * S, -L.lowerArmLen * 0.54, 0);
        arm.lowerAttachFrame.add(runeStrip);
        runeStripGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matIron, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.28
        });

        const knucklePlateGeo = makeRoundedBox(0.076 * S, 0.054 * S, 0.084 * S, 0.014 * S, 2, 2.4);
        const knucklePlate = makeMesh(`gauntlet_knuckle_guard_${side}`, knucklePlateGeo, matBrass);
        knucklePlate.position.set(mitten.gripLocalPos[0] + sgn * 0.024 * S, mitten.gripLocalPos[1] + 0.008 * S, mitten.gripLocalPos[2]);
        mitten.host.add(knucklePlate);
        knucklePlateGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.15 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.36), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.88, 0.018 * S, pH * 0.92, 0.006 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass);
            pTrim.rotation.set(0, 0, -sgn * 0.44);
            pTrim.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.026 * S, 0.056 * S, 0.088 * S, 0.008 * S, 2, 2.4);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matBrass);
                finMesh.position.set(sgn * (pW * 0.22), 0.064 * S, 0);
                finMesh.rotation.z = -sgn * 0.28;
                pPivot.add(finMesh);
                finGeo.dispose();

                const studMesh = makeMesh(`pauldron_rune_stud_${side}`, new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.016 * S, 10), matRune);
                studMesh.position.set(sgn * (pW * 0.50), 0.028 * S, 0);
                studMesh.rotation.z = -sgn * 0.52;
                pPivot.add(studMesh);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.064 * S, rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.034 * S, 0.014 * S, 2, 2.4);
        const kneeCap = makeMesh(`knee_cop_${side}`, kneeGeo, matIron);
        kneeCap.position.set(0, -0.026 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeCap);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matIron, sole: matStone, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, boilerGroupY, L.boilerZ - L.rBoiler - 0.012 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + 0.14 * S }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.056 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [-(L.torsoW * 0.54), 0.04 * S, -0.02 * S], [0.22, -Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_dwarven_runesmith', type: 'capsule', parentNode: animGroup, layer: 'character' });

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