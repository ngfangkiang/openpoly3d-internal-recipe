// Asset: underwater_drill_exo_suit | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid | Heavy Deep-Sea Mining Exo Suit
export const meta = {
    id: 'underwater_drill_exo_suit',
    name: 'Underwater Drill Exo Suit',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'deep_sea_miner', 'rotary_drill', 'openable_cockpit'],
    sceneTags: ['mech', 'exo_suit', 'underwater', 'drill', 'deep_sea', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_yellow', options: ['abyssal_yellow', 'bathysphere_copper', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        hasHydroPack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Drill Suit', values: { colorway: 'abyssal_yellow', accentColor: '', armorBulk: 1.0, hasHydroPack: true, openAmount: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Salvage Frame', values: { colorway: 'arctic_rescue', accentColor: '', armorBulk: 0.88, hasHydroPack: false, openAmount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Trench Titan', values: { colorway: 'bathysphere_copper', accentColor: '', armorBulk: 1.16, hasHydroPack: true, openAmount: 0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Deep Trench Night', values: { colorway: 'abyssal_yellow', accentColor: '#00E5FF', armorBulk: 1.04, hasHydroPack: true, openAmount: 0.65, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Breacher', values: { colorway: 'bathysphere_copper', accentColor: '#FF9E2C', armorBulk: 1.12, hasHydroPack: false, openAmount: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_mining_drone', 'deep_sea_docking_bay', 'underwater_hydrothermal_vent', 'submersible_cargo_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, makeHelmetShell, makeHelmetVisor,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeConformedLimbCuff,
        makeSkinnedLimb, buildHumanoidRigTrunk, buildVinylMittenHand, buildStylizedBoot,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_yellow', 'bathysphere_copper', 'arctic_rescue'], 'abyssal_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.88, 1.16, 1.0);
    const hasHydroPack = options.hasHydroPack !== undefined ? Boolean(options.hasHydroPack) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasHydroPack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_yellow: { armor: '#E5A924', trim: '#C98A2E', frame: '#2B333D', chrome: '#C0CDD8', rubber: '#1F242B', glass: '#6FC4E0', glow: '#00E5FF' },
        bathysphere_copper: { armor: '#B86A3B', trim: '#D4A24C', frame: '#262C34', chrome: '#B8C4D0', rubber: '#212024', glass: '#74C7C9', glow: '#FF9E2C' },
        arctic_rescue: { armor: '#E4EAF0', trim: '#E05A2B', frame: '#263447', chrome: '#CBD6E2', rubber: '#222831', glass: '#68BBE3', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bulk: armorBulk,
        hipY: 1.04 * S,
        torsoLocalY: 0.12 * S,
        torsoH: 0.68 * S,
        chestLocalY: 0.34 * S,
        neckLocalY: 0.68 * S,
        headH: 0.56 * S,
        torsoW: 0.72 * S * armorBulk,
        torsoD: 0.54 * S * armorBulk,
        hipHalfW: 0.23 * S * armorBulk,
        shoulderHalfW: 0.45 * S * armorBulk,
        shoulderLocalY: 0.55 * S,
        upperLegLen: 0.48 * S,
        lowerLegLen: 0.46 * S,
        soleH: 0.10 * S,
        upperArmLen: 0.41 * S,
        lowerArmLen: 0.38 * S,
        hatchW: 0.42 * S * armorBulk,
        hatchH: 0.38 * S,
        rDrill: 0.16 * S * armorBulk,
        drillLen: 0.44 * S,
        rTank: 0.135 * S * armorBulk,
        tankH: 0.54 * S
    });

    const matArmor = makeMat('mat_exo_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.min(0.26, roleProfile.roughnessLadder.armorOrPaint),
        metalness: 0.24,
        hdrMetalness: 0.46,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_exo_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matFrame = makeMat('mat_exo_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_exo_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_exo_rubber', 'cloth_accent', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_exo_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.09,
        metalness: 0.18,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matGlow = makeMat('mat_exo_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalHatchMat = makeCanvasDecal('mat_decal_hatch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C222A';
        ctx.fillRect(16, 16, w - 32, 62);
        ctx.fillStyle = '#F2C12E';
        for (let i = 0; i < 9; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 54, 16);
            ctx.lineTo(52 + i * 54, 16);
            ctx.lineTo(30 + i * 54, 78);
            ctx.lineTo(0 + i * 54, 78);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1C222A';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 100, w - 40, h - 120);
        ctx.fillStyle = '#1C222A';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DS-07', w * 0.5, h * 0.56, w - 80);
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('ABYSSAL DRILL', w * 0.5, h * 0.82, w - 80);
    }, { width: 512, height: 384, roughness: 0.38, metalness: 0.12, transparent: true });

    const decalHudMat = makeCanvasDecal('mat_decal_sonar_hud', (ctx, w, h) => {
        ctx.fillStyle = '#071B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.52, h * 0.32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.52, h * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.52);
        ctx.lineTo(w * 0.36 + h * 0.28, h * 0.52 - h * 0.16);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DEPTH 4200M', w * 0.62, h * 0.34, w * 0.34);
        ctx.fillText('O2    96%', w * 0.62, h * 0.54, w * 0.34);
        ctx.fillText('DRILL RDY', w * 0.62, h * 0.74, w * 0.34);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.06, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const decalPauldronMat = makeCanvasDecal('mat_decal_pauldron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D232B';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#E5A924';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(28 + i * 76, 20);
            ctx.lineTo(66 + i * 76, 20);
            ctx.lineTo(36 + i * 76, h - 20);
            ctx.lineTo(-2 + i * 76, h - 20);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10, transparent: true });

    const decalGaugeMat = makeCanvasDecal('mat_decal_pressure_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#F2EFE6';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.strokeStyle = '#252B33';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D93B3B';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.18, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#1B2028';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#1B2028';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, w * 0.6);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exo_armor) matByName.mat_exo_armor.color.set(p.armor);
        if (matByName.mat_exo_trim) matByName.mat_exo_trim.color.set(p.trim);
        if (matByName.mat_exo_frame) matByName.mat_exo_frame.color.set(p.frame);
        if (matByName.mat_exo_chrome) matByName.mat_exo_chrome.color.set(p.chrome);
        if (matByName.mat_exo_rubber) matByName.mat_exo_rubber.color.set(p.rubber);
        if (matByName.mat_exo_glass) matByName.mat_exo_glass.color.set(p.glass);
        if (matByName.mat_exo_glow) {
            matByName.mat_exo_glow.color.set(g);
            setDayEmissive(matByName.mat_exo_glow, g, 0.35);
            setNightEmissive(matByName.mat_exo_glow, g, 1.55);
        }
        if (matByName.mat_decal_sonar_hud) {
            setDayEmissive(matByName.mat_decal_sonar_hud, g, 0.45);
            setNightEmissive(matByName.mat_decal_sonar_hud, g, 1.15);
        }
    });

    // 1. Humanoid Mech Rig Trunk (lite_11 default, standard_15 Unity-ready)
    const trunk = buildHumanoidRigTrunk(animGroup, L, {
        rigTier: options.rigTier ?? 'lite_11',
        useBones: true
    });

    // 2. Pelvis & Heavy Pressure Skirt
    const pelvisCore = markNamedPart(makeMesh('pelvis_core', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, 0.20 * S, L.torsoD * 0.74, 0.04 * S, 2, 2.55)), matFrame));
    pelvisCore.position.set(0, 0.02 * S, 0);
    const codpiece = makeMesh('pelvis_front_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.bulk, 0.24 * S, 0.16 * S, 0.032 * S, 2, 2.55, 0.85)), matArmor);
    codpiece.position.set(0, -0.02 * S, L.torsoD * 0.34);
    const rearBumper = makeMesh('pelvis_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.62, 0.18 * S, 0.14 * S, 0.03 * S, 2, 2.55)), matArmor);
    rearBumper.position.set(0, 0.01 * S, -L.torsoD * 0.36);
    trunk.hipsPivot.add(pelvisCore, codpiece, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipDrumGeo = makeLatheProfile([[0, -0.07 * S], [0.11 * S, -0.07 * S], [0.12 * S, 0], [0.11 * S, 0.07 * S], [0, 0.07 * S]], 14);
        hipDrumGeo.rotateZ(Math.PI * 0.5);
        const hipDrum = makeMesh(`hip_drum_${tag}`, hipDrumGeo, matFrame);
        hipDrum.position.set(sgn * L.hipHalfW, -0.02 * S, 0);
        trunk.hipsPivot.add(hipDrum);
        hipDrumGeo.dispose();
    }

    // 3. Torso Pressure Hull & Recessed Chest Cockpit
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: L.bulk,
        chestRx: L.torsoW * 0.46,
        chestRz: L.torsoD * 0.48,
        waistTuck: 0.82,
        hipFlare: 1.02
    });
    const torsoCoreMesh = markNamedPart(makeMesh('torso_inner_hull', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 18 }), matFrame));
    trunk.lowerTorsoHost.add(torsoCoreMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, 0.14 * S, L.torsoH - 0.02 * S, {
        clearance: 0.022 * S, thickness: 0.036 * S, isArmorPlate: true
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('torso_chest_cuirass', cuirassGeo, matArmor));
    trunk.lowerTorsoHost.add(cuirassMesh);

    const waistBeltGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, 0.14 * S, {
        clearance: 0.016 * S, thickness: 0.028 * S, overOuterGarment: true
    });
    trunk.lowerTorsoHost.add(makeMesh('torso_waist_seal', waistBeltGeo, matRubber));

    // Neck corrugated gasket + brass collar flange (bridges torsoH into headPivot cleanly)
    const neckY = trunk.toUpperTorsoY(L.torsoH);
    const neckCollarGeo = makeLatheProfile([
        [0, -0.05 * S], [0.23 * S * L.bulk, -0.05 * S], [0.22 * S * L.bulk, 0.01 * S],
        [0.19 * S * L.bulk, 0.03 * S], [0.18 * S * L.bulk, 0.09 * S], [0, 0.09 * S]
    ], 18);
    const neckColumn = makeMesh('neck_column', neckCollarGeo, matRubber);
    neckColumn.position.set(0, neckY, 0);
    const neckFlangeGeo = makeLatheProfile([
        [0, 0], [0.26 * S * L.bulk, 0], [0.26 * S * L.bulk, 0.045 * S], [0.21 * S * L.bulk, 0.06 * S], [0, 0.06 * S]
    ], 18);
    const neckFlange = makeMesh('neck_brass_flange', neckFlangeGeo, matTrim);
    neckFlange.position.set(0, neckY - 0.035 * S, 0);
    trunk.upperTorsoHost.add(neckColumn, neckFlange);
    neckCollarGeo.dispose();
    neckFlangeGeo.dispose();

    // Recessed Chest Cockpit Bay & Articulated Hatch
    const chestMidY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const chestFrontZ = L.torsoD * 0.48 + 0.03 * S;
    const cockpitBay = makeMesh('cockpit_recess_bay', makeRecessedPanel(L.hatchW, L.hatchH, 0.16 * S, 0.035 * S, 0.11 * S, 0.012 * S), matFrame);
    cockpitBay.position.set(0, chestMidY, chestFrontZ - 0.05 * S);
    const pilotSeatBack = makeMesh('cockpit_pilot_seat', makeRoundedBox(L.hatchW * 0.54, L.hatchH * 0.58, 0.045 * S, 0.012 * S, 2, 2.5), matRubber);
    pilotSeatBack.position.set(0, chestMidY - 0.02 * S, chestFrontZ - 0.095 * S);
    const hudFrame = makeMesh('cockpit_sonar_hud', makeRoundedBox(L.hatchW * 0.62, L.hatchH * 0.34, 0.024 * S, 0.008 * S, 1, 2.5), matFrame);
    hudFrame.position.set(0, chestMidY + 0.05 * S, chestFrontZ - 0.015 * S);
    hudFrame.rotation.x = -0.22;
    trunk.upperTorsoHost.add(cockpitBay, pilotSeatBack, hudFrame);
    mountSurfaceDecal('decal_sonar_hud', hudFrame, decalHudMat, [L.hatchW * 0.54, L.hatchH * 0.27], { face: '+z', surfaceOffset: 0.0035, parent: hudFrame });

    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', trunk.upperTorsoHost, [0, chestMidY - L.hatchH * 0.46, chestFrontZ + 0.025 * S], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 68] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [openAmount * 0.95, 0, 0] });
    const hatchDoor = markNamedPart(makeMesh('cockpit_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW * 0.96, L.hatchH * 0.96, 0.055 * S, 0.02 * S, 2, 2.55)), matArmor));
    hatchDoor.position.set(0, L.hatchH * 0.46, 0.02 * S);
    const hatchLatch = makeMesh('cockpit_hatch_handle', makeRoundedBox(0.14 * S, 0.032 * S, 0.035 * S, 0.008 * S, 1, 2.5), matTrim);
    hatchLatch.position.set(0, L.hatchH * 0.86, 0.055 * S);
    cockpitOffset.add(hatchDoor, hatchLatch);
    mountSurfaceDecal('decal_chest_stencil', hatchDoor, decalHatchMat, [L.hatchW * 0.72, L.hatchH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], parent: hatchDoor
    });

    // 4. Bathysphere Diving Helmet (head_pivot)
    const helmCfg = {
        style: 'diving_helm',
        expand: 1.15,
        crownExpand: 1.16,
        sideExpand: 1.14,
        backExpand: 1.15,
        wallThick: 0.032 * S,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 36,
        faceBotElevDeg: -26
    };
    const helmShellGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
    const helmShell = markNamedPart(makeMesh('diving_helmet_shell', helmShellGeo, matArmor));
    helmShell.position.set(0, L.headH * 0.46, 0);

    const helmVisorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome', domeBulge: 0.028 * S });
    const helmVisor = markNamedPart(makeMesh('diving_helmet_visor', helmVisorGeo, matGlass, false));
    helmVisor.position.set(0, L.headH * 0.46, 0);

    const innerHeadCore = makeMesh('helmet_inner_core', makeRoundedBox(L.headH * 0.62, L.headH * 0.58, L.headH * 0.52, 0.09 * S, 2, 2.4), matFrame);
    innerHeadCore.position.set(0, L.headH * 0.45, -0.03 * S);
    const innerOpticStrip = makeMesh('helmet_inner_optic', makeRoundedBox(L.headH * 0.44, 0.065 * S, 0.08 * S, 0.018 * S, 2, 2.4), matGlow, false);
    innerOpticStrip.position.set(0, L.headH * 0.49, L.headH * 0.25);

    const bezelGeo = makeLatheProfile([
        [0.145 * S, -0.02 * S], [0.185 * S, -0.02 * S], [0.185 * S, 0.025 * S], [0.145 * S, 0.025 * S]
    ], 20);
    bezelGeo.rotateX(Math.PI * 0.5);
    const visorBezel = makeMesh('helmet_viewport_bezel', bezelGeo, matTrim);
    visorBezel.position.set(0, L.headH * 0.48, L.headH * 0.45);
    bezelGeo.dispose();

    const grilleH = makeMesh('helmet_grille_h', makeRoundedBox(0.32 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTrim);
    grilleH.position.set(0, L.headH * 0.48, L.headH * 0.56);
    const grilleV = makeMesh('helmet_grille_v', makeRoundedBox(0.024 * S, 0.30 * S, 0.024 * S, 0.008 * S, 1, 2.5), matTrim);
    grilleV.position.set(0, L.headH * 0.48, L.headH * 0.565);

    const topValveGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.065 * S, 0.055 * S], [0.09 * S, 0.075 * S], [0, 0.085 * S]], 14);
    const topValve = makeMesh('helmet_top_valve', topValveGeo, matTrim);
    topValve.position.set(0, L.headH * 0.98, -0.02 * S);
    topValveGeo.dispose();

    const rearValve = makeMesh('helmet_rear_regulator', makeRoundedBox(0.18 * S, 0.14 * S, 0.10 * S, 0.025 * S, 2, 2.5), matFrame);
    rearValve.position.set(0, L.headH * 0.46, -L.headH * 0.52);

    trunk.headPivot.add(helmShell, helmVisor, innerHeadCore, innerOpticStrip, visorBezel, grilleH, grilleV, topValve, rearValve);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earPodGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0.06 * S, 0.075 * S], [0, 0.075 * S]], 14);
        earPodGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const earPod = makeMesh(`helmet_sonar_pod_${tag}`, earPodGeo, matTrim);
        earPod.position.set(sgn * (L.headH * 0.48), L.headH * 0.46, 0);
        trunk.headPivot.add(earPod);
        earPodGeo.dispose();
    }

    // 5. Articulated Pauldrons with Hero Asymmetry (strictly clear of head_pivot)
    const pauldronY = trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S);
    const pauldronLPivot = markNamedPart(mountPivotAtLocal('pauldron_l_pivot', trunk.upperTorsoHost, [L.shoulderHalfW - 0.03 * S, pauldronY, 0], {
        role: 'pauldron_l', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-8, 38] }
    }));
    const pauldronRPivot = markNamedPart(mountPivotAtLocal('pauldron_r_pivot', trunk.upperTorsoHost, [-L.shoulderHalfW + 0.03 * S, pauldronY, 0], {
        role: 'pauldron_r', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-38, 8] }
    }));

    for (const [sgn, pPivot] of [[1, pauldronLPivot], [-1, pauldronRPivot]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pShell = makeMesh(`pauldron_shell_${tag}`, bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S * L.bulk, 0.28 * S, 0.045 * S, 1.35, 0.9, { oval: 0.25 })), matArmor);
        pShell.rotation.y = sgn * Math.PI * 0.5;
        pShell.rotation.z = -sgn * 0.22;
        pShell.position.set(sgn * 0.14 * S * L.bulk, 0.02 * S, 0);
        const pBracket = makeMesh(`pauldron_bracket_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.5), matFrame);
        pBracket.position.set(sgn * 0.05 * S, 0.04 * S, 0);
        pPivot.add(pShell, pBracket);
    }

    // Left Pauldron Asymmetric Focal: Deep-Sea Dual LED Floodlight Pod + Roll Cage
    const lightPod = makeMesh('pauldron_l_floodlight_body', makeRoundedBox(0.18 * S, 0.11 * S, 0.16 * S, 0.022 * S, 2, 2.5), matFrame);
    lightPod.position.set(0.14 * S * L.bulk, 0.17 * S, 0.04 * S);
    const lightLens = makeMesh('pauldron_l_floodlight_lens', makeRoundedBox(0.13 * S, 0.065 * S, 0.025 * S, 0.01 * S, 1, 2.5), matGlow, false);
    lightLens.position.set(0.14 * S * L.bulk, 0.17 * S, 0.125 * S);
    const lightCage = makeMesh('pauldron_l_floodlight_cage', makeRoundedBox(0.21 * S, 0.025 * S, 0.18 * S, 0.008 * S, 1, 2.5), matTrim);
    lightCage.position.set(0.14 * S * L.bulk, 0.235 * S, 0.04 * S);
    pauldronLPivot.add(lightPod, lightLens, lightCage);

    // Right Pauldron Asymmetric Focal: Heavy Blast Shield + Hazard Stencil + Sonar Whip Antenna
    const blastShield = makeMesh('pauldron_r_blast_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.30 * S, 0.32 * S, 0.015 * S, 2, 2.55)), matArmor);
    blastShield.position.set(-0.24 * S * L.bulk, 0.03 * S, 0.02 * S);
    const whipMast = makeMesh('pauldron_r_sonar_mast', makeRoundedBox(0.026 * S, 0.44 * S, 0.026 * S, 0.008 * S, 1, 2.6), matFrame);
    whipMast.position.set(-0.16 * S * L.bulk, 0.32 * S, -0.10 * S);
    const whipTip = makeMesh('pauldron_r_sonar_beacon', makeRoundedBox(0.042 * S, 0.055 * S, 0.042 * S, 0.012 * S, 1, 2.5), matGlow, false);
    whipTip.position.set(-0.16 * S * L.bulk, 0.54 * S, -0.10 * S);
    pauldronRPivot.add(blastShield, whipMast, whipTip);
    mountSurfaceDecal('decal_pauldron_r', blastShield, decalPauldronMat, [0.24 * S, 0.14 * S], { face: '-x', surfaceOffset: 0.0045, parent: blastShield });

    // 6. Dorsal Hydro-Pack (Toggleable via hasHydroPack) OR Compact Spine Reactor
    const backY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const backZ = -L.torsoD * 0.52;
    let thrusterLPivot = null;
    let thrusterRPivot = null;

    if (hasHydroPack) {
        const packFrame = markNamedPart(makeMesh('hydro_pack_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S * L.bulk, 0.50 * S, 0.20 * S, 0.04 * S, 2, 2.55)), matFrame));
        packFrame.position.set(0, backY, backZ - 0.06 * S);
        trunk.upperTorsoHost.add(packFrame);

        const tankGeo = makeLatheProfile([
            [0, -L.tankH * 0.5], [L.rTank * 0.82, -L.tankH * 0.48], [L.rTank, -L.tankH * 0.36],
            [L.rTank, L.tankH * 0.36], [L.rTank * 0.80, L.tankH * 0.48], [0, L.tankH * 0.5]
        ], 16);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tank = makeMesh(`ballast_tank_${tag}`, tankGeo, matArmor);
            tank.position.set(sgn * 0.17 * S * L.bulk, backY + 0.04 * S, backZ - 0.18 * S);
            const bandTop = makeMesh(`tank_band_top_${tag}`, makeRoundedBox(L.rTank * 2.15, 0.045 * S, L.rTank * 2.15, 0.012 * S, 1, 2.5), matTrim);
            bandTop.position.set(sgn * 0.17 * S * L.bulk, backY + 0.18 * S, backZ - 0.18 * S);
            const bandBot = makeMesh(`tank_band_bot_${tag}`, makeRoundedBox(L.rTank * 2.15, 0.045 * S, L.rTank * 2.15, 0.012 * S, 1, 2.5), matTrim);
            bandBot.position.set(sgn * 0.17 * S * L.bulk, backY - 0.10 * S, backZ - 0.18 * S);
            trunk.upperTorsoHost.add(tank, bandTop, bandBot);
        }
        tankGeo.dispose();

        const manifold = makeMesh('hydro_manifold_bridge', makeRoundedBox(0.42 * S * L.bulk, 0.08 * S, 0.12 * S, 0.02 * S, 2, 2.5), matTrim);
        manifold.position.set(0, backY + 0.31 * S, backZ - 0.18 * S);
        const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0, 0.04 * S]], 16);
        gaugeHousingGeo.rotateX(-Math.PI * 0.5);
        const gaugeHousing = makeMesh('hydro_pressure_gauge', gaugeHousingGeo, matTrim);
        gaugeHousing.position.set(0, backY + 0.06 * S, backZ - 0.25 * S);
        trunk.upperTorsoHost.add(manifold, gaugeHousing);
        gaugeHousingGeo.dispose();
        mountSurfaceDecal('decal_pressure_gauge', gaugeHousing, decalGaugeMat, [0.12 * S, 0.12 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.004, parent: gaugeHousing });

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.115 * S, -0.08 * S], [0.095 * S, -0.18 * S], [0.075 * S, -0.18 * S], [0.065 * S, -0.05 * S], [0, -0.05 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, trunk.upperTorsoHost, [sgn * 0.24 * S * L.bulk, backY - 0.18 * S, backZ - 0.24 * S], {
                role: `thruster_${tag}`, order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
            }));
            if (sgn > 0) thrusterLPivot = tPivot; else thrusterRPivot = tPivot;
            const nozzle = makeMesh(`hydro_nozzle_${tag}`, nozzleGeo, matFrame);
            nozzle.rotation.x = 0.24;
            const coreGlow = makeMesh(`hydro_thruster_core_${tag}`, makeRoundedBox(0.10 * S, 0.06 * S, 0.10 * S, 0.025 * S, 2, 2.4), matGlow, false);
            coreGlow.position.set(0, -0.08 * S, -0.02 * S);
            tPivot.add(nozzle, coreGlow);
        }
        nozzleGeo.dispose();
    } else {
        const spineCore = markNamedPart(makeMesh('compact_spine_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S * L.bulk, 0.44 * S, 0.16 * S, 0.035 * S, 2, 2.55)), matArmor));
        spineCore.position.set(0, backY, backZ - 0.04 * S);
        const spineVent = makeMesh('compact_spine_vent', makeRecessedPanel(0.28 * S * L.bulk, 0.24 * S, 0.06 * S, 0.025 * S, 0.035 * S, 0.008 * S), matFrame);
        spineVent.rotation.y = Math.PI;
        spineVent.position.set(0, backY, backZ - 0.125 * S);
        const spineStatus = makeMesh('compact_spine_cell', makeRoundedBox(0.12 * S, 0.16 * S, 0.04 * S, 0.012 * S, 1, 2.5), matGlow, false);
        spineStatus.position.set(0, backY, backZ - 0.11 * S);
        const spineLug = makeMesh('compact_spine_tow_lug', makeRoundedBox(0.24 * S, 0.055 * S, 0.08 * S, 0.015 * S, 1, 2.5), matTrim);
        spineLug.position.set(0, backY + 0.23 * S, backZ - 0.05 * S);
        trunk.upperTorsoHost.add(spineCore, spineVent, spineStatus, spineLug);
    }

    // 7. Skinned Arms: Left Manipulator Claw + Right Rotary Mining Drill
    const shoulderY = trunk.toUpperTorsoY(L.shoulderLocalY);
    const armL = makeSkinnedLimb('arm_l_mesh', matRubber, {
        upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
        rTop: 0.095 * S * L.bulk, rJoint: 0.085 * S * L.bulk, rEnd: 0.08 * S * L.bulk,
        origin: [L.shoulderHalfW, shoulderY, 0],
        restAngleZDeg: 14, lowerBendXDeg: -16,
        upperBoneName: 'arm_l_pivot', lowerBoneName: 'forearm_l_pivot',
        parent: trunk.upperTorsoHost
    });
    const armR = makeSkinnedLimb('arm_r_mesh', matRubber, {
        upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
        rTop: 0.095 * S * L.bulk, rJoint: 0.088 * S * L.bulk, rEnd: 0.088 * S * L.bulk,
        origin: [-L.shoulderHalfW, shoulderY, 0],
        restAngleZDeg: -14, lowerBendXDeg: -16,
        upperBoneName: 'arm_r_pivot', lowerBoneName: 'forearm_r_pivot',
        parent: trunk.upperTorsoHost
    });

    for (const [tag, arm] of [['l', armL], ['r', armR]]) {
        const bicepArmor = makeMesh(`bicep_armor_${tag}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.15, yEndFrac: 0.85, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        })), matArmor);
        arm.upperAttachFrame.add(bicepArmor);
        const elbowGuard = makeMesh(`elbow_guard_${tag}`, makeRoundedBox(0.19 * S * L.bulk, 0.13 * S, 0.18 * S * L.bulk, 0.03 * S, 2, 2.5), matFrame);
        elbowGuard.position.set(0, -L.upperArmLen, -0.02 * S);
        arm.upperAttachFrame.add(elbowGuard);
    }

    // Left Forearm Armored Gauntlet + Mitten Hand + Hydraulic Pincer Claws
    const forearmCuffL = makeMesh('forearm_gauntlet_l', bakeConvexEdgeHighlight(makeConformedLimbCuff(armL, {
        segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.92, clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.018 * S
    })), matArmor);
    armL.lowerAttachFrame.add(forearmCuffL);

    const handLPivot = trunk.attachHandPivot('l', armL.lowerBone, armL.endLocalPos);
    const handLHost = handLPivot ?? armL.lowerAttachFrame;
    const mittenL = buildVinylMittenHand('l', handLHost, matFrame, {
        lowerArmLen: L.lowerArmLen, endRestRot: armL.endRestRot, isWristPivot: Boolean(handLPivot), scale: S * 1.24
    });
    const clawBaseY = handLPivot ? -0.04 * S : -L.lowerArmLen - 0.04 * S;
    for (const cSgn of [-1, 1]) {
        const pincer = makeMesh(`claw_pincer_${cSgn > 0 ? 'inner' : 'outer'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.18 * S, 0.095 * S, 0.012 * S, 2, 2.55, 0.65)), matChrome);
        pincer.position.set(cSgn * 0.095 * S, clawBaseY - 0.08 * S, 0.03 * S);
        pincer.rotation.z = -cSgn * 0.18;
        handLHost.add(pincer);
    }

    // Right Forearm Heavy Rotary Mining Drill Assembly
    const forearmCuffR = makeMesh('forearm_drill_housing', bakeConvexEdgeHighlight(makeConformedLimbCuff(armR, {
        segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.95, clearance: 0.024 * S, flareTop: 0.020 * S, flareBot: 0.028 * S
    })), matArmor);
    const drillCollarGeo = makeLatheProfile([
        [0, 0], [L.rDrill * 0.96, 0], [L.rDrill * 1.05, -0.06 * S], [L.rDrill * 0.92, -0.14 * S], [0, -0.14 * S]
    ], 16);
    const drillCollar = makeMesh('drill_motor_collar', drillCollarGeo, matFrame);
    drillCollar.position.set(0, -L.lowerArmLen + 0.04 * S, 0);
    const drillStatusRing = makeMesh('drill_status_ring', makeRoundedBox(L.rDrill * 1.86, 0.026 * S, L.rDrill * 1.86, 0.01 * S, 1, 2.4), matGlow, false);
    drillStatusRing.position.set(0, -L.lowerArmLen - 0.01 * S, 0);
    armR.lowerAttachFrame.add(forearmCuffR, drillCollar, drillStatusRing);
    drillCollarGeo.dispose();

    const handRPivot = trunk.attachHandPivot('r', armR.lowerBone, armR.endLocalPos);
    const handRHost = handRPivot ?? armR.lowerAttachFrame;
    const drillAnchorY = handRPivot ? -0.08 * S : -L.lowerArmLen - 0.08 * S;

    const drillBitPivot = markNamedPart(mountPivotAtLocal('drill_bit_pivot', handRHost, [0, drillAnchorY, 0], {
        role: 'drill_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 84, spinAxis: 'y' }
    }));
    const augerGeo = makeLatheProfile([
        [0, 0], [L.rDrill * 0.94, 0], [L.rDrill * 0.86, -L.drillLen * 0.25],
        [L.rDrill * 0.64, -L.drillLen * 0.56], [L.rDrill * 0.34, -L.drillLen * 0.84], [0, -L.drillLen]
    ], 16);
    const augerMesh = markNamedPart(makeMesh('drill_auger_cone', bakeConvexEdgeHighlight(augerGeo, 0.14), matChrome));
    drillBitPivot.add(augerMesh);
    augerGeo.dispose();

    for (let f = 0; f < 4; f++) {
        const ang = (f * Math.PI) * 0.5;
        const flute = makeMesh(`drill_flute_${f + 1}`, makeRoundedBox(0.036 * S, L.drillLen * 0.84, 0.075 * S, 0.01 * S, 1, 2.5, 0.35), matTrim);
        flute.position.set(Math.sin(ang) * L.rDrill * 0.50, -L.drillLen * 0.45, Math.cos(ang) * L.rDrill * 0.50);
        flute.rotation.y = ang;
        flute.rotation.x = 0.28;
        flute.rotation.z = 0.26;
        drillBitPivot.add(flute);
    }

    // 8. Heavy Skinned Legs + Telescoping Knee Pistons + Weighted Diving Boots
    const legL = makeSkinnedLimb('leg_l_mesh', matRubber, {
        upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
        rTop: 0.125 * S * L.bulk, rJoint: 0.105 * S * L.bulk, rEnd: 0.10 * S * L.bulk,
        origin: [L.hipHalfW, -0.02 * S, 0],
        restAngleZDeg: 0, lowerBendXDeg: 0,
        isLeg: true, profile: 'anatomical_leg',
        upperBoneName: 'leg_l_pivot', lowerBoneName: 'shin_l_pivot',
        parent: trunk.hipsPivot
    });
    const legR = makeSkinnedLimb('leg_r_mesh', matRubber, {
        upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
        rTop: 0.125 * S * L.bulk, rJoint: 0.105 * S * L.bulk, rEnd: 0.10 * S * L.bulk,
        origin: [-L.hipHalfW, -0.02 * S, 0],
        restAngleZDeg: 0, lowerBendXDeg: 0,
        isLeg: true, profile: 'anatomical_leg',
        upperBoneName: 'leg_r_pivot', lowerBoneName: 'shin_r_pivot',
        parent: trunk.hipsPivot
    });

    for (const [side, leg] of [['l', legL], ['r', legR]]) {
        const thighPlate = makeMesh(`thigh_armor_${side}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.86, clearance: 0.020 * S, flareTop: 0.016 * S, flareBot: 0.010 * S
        })), matArmor);
        const kneeGuard = makeMesh(`knee_armor_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * L.bulk, 0.18 * S, 0.14 * S, 0.032 * S, 2, 2.55)), matTrim);
        kneeGuard.position.set(0, -L.upperLegLen, 0.11 * S * L.bulk);
        leg.upperAttachFrame.add(thighPlate, kneeGuard);

        const shinGreave = makeMesh(`shin_greave_${side}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.82, clearance: 0.022 * S, flareTop: 0.016 * S, flareBot: 0.022 * S
        })), matArmor);
        leg.lowerAttachFrame.add(shinGreave);

        // Coupled hydraulic knee actuator (never static strut across knee!)
        buildTelescopingPiston(
            `knee_piston_${side}`,
            leg.upperAttachFrame, [0, -L.upperLegLen * 0.48, -0.115 * S * L.bulk],
            leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.44, -0.115 * S * L.bulk],
            [0.036 * S, 0.021 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        buildStylizedBoot(side, bootHost, { leather: matArmor, sole: matRubber, hardware: matTrim }, {
            leg, soleH: L.soleH, isFootPivot: Boolean(footPivot), scale: S * 1.08, hasToeCap: true, hasBuckle: true
        });
        const toeWeightY = footPivot ? -L.soleH * 0.36 : -L.lowerLegLen - L.soleH * 0.36;
        const toeWeight = makeMesh(`diving_boot_ballast_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * L.bulk, 0.085 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matTrim);
        toeWeight.position.set(0, toeWeightY, 0.15 * S);
        bootHost.add(toeWeight);
    }

    // 9. Standard & Role-Specific Hardware Sockets
    addSocket('hand_l', mittenL.host, mittenL.gripLocalPos, armL.handSocketForwardRot, {
        accepts: ['shield', 'weapon_melee', 'tool'],
        tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('hand_r', handRHost, [0, drillAnchorY - L.drillLen, 0], armR.handSocketForwardRot, {
        accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
        tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
    });
    addSocket('head_top', trunk.headPivot, [0, L.headH * 1.06, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.56, headRz: L.headH * 0.56, hairCrownExpand: 1.16 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, backY, backZ - (hasHydroPack ? 0.28 * S : 0.13 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: L.bulk, pauldronsTier: 3, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', pauldronRPivot, [-0.14 * S * L.bulk, 0.22 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (hasHydroPack && thrusterLPivot && thrusterRPivot) {
        addSocket('thruster_fx_l', thrusterLPivot, [0, -0.18 * S, -0.04 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
        addSocket('thruster_fx_r', thrusterRPivot, [0, -0.18 * S, -0.04 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    }

    // 10. Analytical Colliders
    addAutoCollider([trunk.hipsPivot, trunk.lowerTorsoHost], { name: 'col_exo_body', type: 'capsule', parentNode: trunk.hipsPivot, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_exo_helmet', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });
    addAutoCollider(drillBitPivot, { name: 'col_exo_drill', type: 'box', parentNode: drillBitPivot, layer: 'character' });

    const legLength = L.upperLegLen + L.lowerLegLen + L.soleH;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(legLength.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}