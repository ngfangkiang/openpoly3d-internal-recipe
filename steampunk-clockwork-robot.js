// Asset: steampunk_clockwork_robot | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: 16B_combat_walker_mech (biped_humanoid) | Dual-Layer Brass & Cast-Iron Automaton
// Features: Boiler Chest Furnace Core, Articulated Flywheel, Telescoping Knee Pistons, Pauldrons & Steam Stacks

export const meta = {
    id: 'steampunk_clockwork_robot',
    name: 'Steampunk Clockwork Robot',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'equippable_sockets', 'steam_boiler', 'articulated_biped'],
    sceneTags: ['steampunk', 'robot', 'automaton', 'clockwork', 'mech', 'brass'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'copper_foundry', 'obsidian_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSteamStacks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Victorian Brass', values: { colorway: 'victorian_brass', accentColor: '', armorBulk: 1.0, pauldronsTier: 2, hasSteamStacks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Workshop Scout', values: { colorway: 'copper_foundry', accentColor: '', armorBulk: 0.88, pauldronsTier: 1, hasSteamStacks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dreadnought Boiler', values: { colorway: 'victorian_brass', accentColor: '', armorBulk: 1.16, pauldronsTier: 3, hasSteamStacks: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Furnace', values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', armorBulk: 1.04, pauldronsTier: 2, hasSteamStacks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aether Striker', values: { colorway: 'copper_foundry', accentColor: '#00E5FF', armorBulk: 0.96, pauldronsTier: 3, hasSteamStacks: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steampunk_airship_skiff', 'brass_pressure_boiler', 'clockwork_gear_turret', 'aether_steam_cannon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeBeveledExtrude, makeCogPoints, makeCurvedPatch, makeTaperedTube,
        makeHelmetShell, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, buildHumanoidRigTrunk, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildTelescopingPiston,
        mountPivotAtLocal, attachCenteredSpinMesh, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'copper_foundry', 'obsidian_iron'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasSteamStacks = options.hasSteamStacks !== undefined ? Boolean(options.hasSteamStacks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, pauldronsTier, hasSteamStacks, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_brass: { armor: '#C9963E', copper: '#B8663B', frame: '#343A42', chrome: '#C2CCD6', leather: '#5A3A22', glow: '#FF9E2C' },
        copper_foundry: { armor: '#B8623A', copper: '#D4A24C', frame: '#2E343D', chrome: '#B8C4D0', leather: '#4D301C', glow: '#00E5FF' },
        obsidian_iron: { armor: '#434C59', copper: '#C48A3A', frame: '#242930', chrome: '#BCC8D4', leather: '#3D2719', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.48 * S,
        headRx: 0.24 * S,
        headRz: 0.23 * S,
        hipY: 0.86 * S,
        torsoLocalY: 0.09 * S,
        chestLocalY: 0.24 * S,
        torsoH: 0.62 * S,
        torsoW: 0.56 * S * armorBulk,
        torsoD: 0.44 * S,
        neckLocalY: 0.65 * S,
        shoulderLocalY: 0.50 * S,
        shoulderHalfW: (0.35 * armorBulk + 0.045) * S,
        upperArmLen: 0.31 * S,
        lowerArmLen: 0.30 * S,
        hipSpreadX: 0.165 * S * armorBulk,
        upperLegLen: 0.39 * S,
        lowerLegLen: 0.39 * S,
        soleH: 0.08 * S,
        boilerR: 0.18 * S,
        boilerH: 0.44 * S
    });

    const matBrass = makeMat('mat_bot_brass', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.28,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCopper = makeMat('mat_bot_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bot_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.50, metalness: 0.50, hdrMetalness: 0.80
    });
    const matChrome = makeMat('mat_bot_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLeather = makeMat('mat_bot_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_bot_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.45, depthWrite: false
    });
    const matGlow = makeMat('mat_bot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_bot_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#F6EDD9';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#2C221A';
            ctx.lineWidth = i % 2 === 0 ? w * 0.025 : w * 0.015;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.45) * r * 0.64, cy + Math.sin(-0.45) * r * 0.64);
        ctx.stroke();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2C221A';
        ctx.font = `bold ${Math.round(w * 0.12)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.52, w * 0.45);
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        dayEmissive: '#FFF0D4', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matPlateDecal = makeCanvasDecal('mat_bot_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A221B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#F2D08B';
        ctx.font = `bold ${Math.round(h * 0.42)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV', w * 0.5, h * 0.52, w * 0.76);
    }, { size: 256, width: 256, height: 128, roughness: 0.34, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bot_brass) matByName.mat_bot_brass.color.set(p.armor);
        if (matByName.mat_bot_copper) matByName.mat_bot_copper.color.set(p.copper);
        if (matByName.mat_bot_frame) matByName.mat_bot_frame.color.set(p.frame);
        if (matByName.mat_bot_leather) matByName.mat_bot_leather.color.set(p.leather);
        if (matByName.mat_bot_glow) {
            matByName.mat_bot_glow.color.set(g);
            setDayEmissive(matByName.mat_bot_glow, g, 0.38);
            setNightEmissive(matByName.mat_bot_glow, g, 1.55);
        }
        if (matByName.mat_bot_gauge_decal) {
            setNightEmissive(matByName.mat_bot_gauge_decal, g, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // --- Pelvis & Waist ---
    const pelvisFrame = makeMesh('pelvis_frame', makeRoundedBox(L.hipSpreadX * 2 + 0.14 * S, 0.18 * S, 0.28 * S, 0.036 * S, 2, 2.5), matFrame);
    pelvisFrame.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisFrame);

    const pelvisFront = makeMesh('pelvis_armor_front', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.19 * S, 0.09 * S, 0.025 * S, 2, 2.55, 1.12), 0.12), matBrass);
    pelvisFront.position.set(0, 0.025 * S, 0.135 * S);
    const pelvisRear = makeMesh('pelvis_armor_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * armorBulk, 0.17 * S, 0.08 * S, 0.024 * S, 2, 2.55, 1.05), 0.12), matBrass);
    pelvisRear.position.set(0, 0.035 * S, -0.135 * S);
    const waistRing = makeMesh('waist_copper_ring', makeRoundedBox(L.torsoW * 0.84, 0.075 * S, L.torsoD * 0.78, 0.022 * S, 2, 2.5), matCopper);
    waistRing.position.set(0, 0.12 * S, 0);
    trunk.hipsPivot.add(pelvisFront, pelvisRear, waistRing);

    const buckleGeo = makeBeveledExtrude(makeCogPoints(8, 0.058 * S, 0.044 * S, 0.48), 0.024 * S, 0.005 * S);
    const waistGear = makeMesh('waist_gear_buckle', buckleGeo, matChrome);
    waistGear.position.set(0, 0.12 * S, L.torsoD * 0.39 + 0.014 * S);
    trunk.hipsPivot.add(waistGear);
    buckleGeo.dispose();

    const hipPouch = makeMesh('hip_tool_pouch_l', makeRoundedBox(0.085 * S, 0.12 * S, 0.13 * S, 0.022 * S, 2, 2.4), matLeather);
    hipPouch.position.set(L.hipSpreadX + 0.10 * S, 0.05 * S, 0.02 * S);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.5), matBrass, false);
    pouchClasp.position.set(L.hipSpreadX + 0.145 * S, 0.06 * S, 0.02 * S);
    trunk.hipsPivot.add(hipPouch, pouchClasp);

    // --- Torso Boiler Cuirass & Chest Furnace Core ---
    const torsoCore = makeMesh('torso_inner_frame', makeRoundedBox(L.torsoW * 0.76, L.torsoH * 0.92, L.torsoD * 0.74, 0.05 * S, 2, 2.5), matFrame);
    torsoCore.position.set(0, L.torsoH * 0.46, 0);
    trunk.torsoPivot.add(torsoCore);

    const cuirassGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.76, L.torsoD, 0.068 * S, 2, 2.55, 1.14), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('torso_boiler_chest', cuirassGeo, matBrass));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const furnaceBay = markNamedPart(makeMesh('chest_furnace_bay', makeRecessedPanel(0.24 * S, 0.22 * S, 0.085 * S, 0.032 * S, 0.048 * S, 0.010 * S), matCopper));
    furnaceBay.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.55), L.torsoD * 0.5 + 0.006 * S);
    trunk.upperTorsoHost.add(furnaceBay);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.55), L.torsoD * 0.5 + 0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 16, spinAxis: 'z' }
    }));
    const coreOrbGeo = makeLatheProfile([[0, -0.055 * S], [0.058 * S, -0.032 * S], [0.068 * S, 0], [0.058 * S, 0.032 * S], [0, 0.055 * S]], 14);
    coreOrbGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('furnace_core_glow', coreOrbGeo, matGlow, false));
    coreOrbGeo.dispose();

    const bezelGeo = makeLatheProfile([[0.068 * S, 0], [0.088 * S, 0], [0.092 * S, 0.026 * S], [0.072 * S, 0.030 * S], [0.066 * S, 0.014 * S], [0.068 * S, 0]], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const furnaceBezel = makeMesh('furnace_bezel_ring', bezelGeo, matBrass);
    furnaceBezel.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.55), L.torsoD * 0.5 + 0.024 * S);
    bezelGeo.dispose();

    const sightGlassGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S], [0.042 * S, 0.032 * S], [0, 0.038 * S]], 14);
    sightGlassGeo.rotateX(Math.PI * 0.5);
    const sightGlass = makeMesh('furnace_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.55), L.torsoD * 0.5 + 0.034 * S);
    sightGlassGeo.dispose();
    trunk.upperTorsoHost.add(furnaceBezel, sightGlass);

    // Asymmetric Left Chest Pressure Gauge + Right Chest Unit Plate + Diagonal Strap
    const rGauge = 0.054 * S;
    const gaugeGeo = makeLatheProfile([[0, 0], [rGauge * 1.12, 0], [rGauge * 1.12, 0.026 * S], [rGauge, 0.032 * S], [0, 0.032 * S]], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('chest_gauge_housing_l', gaugeGeo, matCopper);
    gaugeHousing.position.set(L.torsoW * 0.30, trunk.toUpperTorsoY(L.torsoH * 0.78), L.torsoD * 0.49);
    trunk.upperTorsoHost.add(gaugeHousing);
    gaugeGeo.dispose();
    mountSurfaceDecal('chest_gauge_face_l', gaugeHousing, matGaugeDecal, [rGauge * 1.76, rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: trunk.upperTorsoHost
    });

    const plateHost = makeMesh('chest_nameplate_r', makeRoundedBox(0.13 * S, 0.068 * S, 0.024 * S, 0.006 * S, 1, 2.6), matCopper);
    plateHost.position.set(-L.torsoW * 0.28, trunk.toUpperTorsoY(L.torsoH * 0.78), L.torsoD * 0.495);
    trunk.upperTorsoHost.add(plateHost);
    mountSurfaceDecal('chest_nameplate_decal_r', plateHost, matPlateDecal, [0.112 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: trunk.upperTorsoHost
    });

    const strapPts = [
        [L.torsoW * 0.36, trunk.toUpperTorsoY(L.torsoH * 0.90), L.torsoD * 0.44],
        [L.torsoW * 0.14, trunk.toUpperTorsoY(L.torsoH * 0.66), L.torsoD * 0.53],
        [-L.torsoW * 0.18, trunk.toUpperTorsoY(L.torsoH * 0.38), L.torsoD * 0.51],
        [-L.torsoW * 0.38, trunk.toUpperTorsoY(L.torsoH * 0.20), L.torsoD * 0.34]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 14, 8, { profile: 'strap', aspect: 0.32 });
    trunk.upperTorsoHost.add(makeMesh('chest_leather_strap', strapGeo, matLeather));
    strapGeo.dispose();

    // Neck Collar & Articulated Neck Piston
    const collarGeo = makeLatheProfile([[0.092 * S, 0], [0.155 * S, 0], [0.165 * S, 0.036 * S], [0.135 * S, 0.068 * S], [0.092 * S, 0.068 * S], [0.092 * S, 0]], 16);
    const neckCollar = makeMesh('neck_collar_flange', collarGeo, matCopper);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.02 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const neckColGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.078 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const neckColumn = makeMesh('neck_column', neckColGeo, matFrame);
    neckColumn.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.03 * S), 0);
    trunk.upperTorsoHost.add(neckColumn);
    neckColGeo.dispose();

    // --- Back-3/4 Focal Assembly: Dorsal Boiler, Clockwork Flywheel & Steam Thrusters ---
    const boilerGeo = makeLatheProfile([
        [0, 0], [L.boilerR * 0.88, 0.02 * S], [L.boilerR, 0.06 * S],
        [L.boilerR, L.boilerH - 0.06 * S], [L.boilerR * 0.88, L.boilerH - 0.02 * S], [0, L.boilerH]
    ], 18);
    const backBoiler = markNamedPart(makeMesh('back_steam_boiler', boilerGeo, matBrass));
    backBoiler.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.22), -L.torsoD * 0.5 - L.boilerR * 0.58);
    trunk.upperTorsoHost.add(backBoiler);
    boilerGeo.dispose();

    for (const [idx, yFrac] of [0.36, 0.68].entries()) {
        const bandGeo = makeLatheProfile([
            [L.boilerR * 0.94, 0], [L.boilerR + 0.014 * S, 0],
            [L.boilerR + 0.014 * S, 0.038 * S], [L.boilerR * 0.94, 0.038 * S], [L.boilerR * 0.94, 0]
        ], 18);
        const band = makeMesh(`back_boiler_band_${idx + 1}`, bandGeo, matCopper);
        band.position.set(0, trunk.toUpperTorsoY(L.torsoH * yFrac), -L.torsoD * 0.5 - L.boilerR * 0.58);
        trunk.upperTorsoHost.add(band);
        bandGeo.dispose();
    }

    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.54), -L.torsoD * 0.5 - L.boilerR * 1.62], {
        role: 'clockwork_flywheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const cogGeo = makeBeveledExtrude(makeCogPoints(12, 0.145 * S, 0.112 * S, 0.46), 0.032 * S, 0.006 * S);
    const cogMesh = makeMesh('back_clockwork_gear', cogGeo, matChrome);
    attachCenteredSpinMesh(flywheelPivot, cogMesh, 'z');
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.038 * S, 0.048 * S], [0, 0.052 * S]], 12);
    hubGeo.rotateX(-Math.PI * 0.5);
    flywheelPivot.add(makeMesh('back_gear_hub', hubGeo, matCopper));
    hubGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const thrPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [sgn * 0.15 * S, trunk.toUpperTorsoY(L.torsoH * 0.24), -L.torsoD * 0.5 - L.boilerR * 0.92], {
            role: 'steam_thruster', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 18] }
        });
        const nozGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.042 * S, -0.04 * S], [0.064 * S, -0.11 * S], [0.048 * S, -0.11 * S], [0.032 * S, -0.04 * S], [0, -0.04 * S]], 12);
        thrPivot.add(makeMesh(`steam_nozzle_${side}`, nozGeo, matFrame));
        nozGeo.dispose();
        const thrCore = makeMesh(`thruster_glow_${side}`, makeRoundedBox(0.055 * S, 0.03 * S, 0.055 * S, 0.012 * S, 1, 2.2), matGlow, false);
        thrCore.position.set(0, -0.065 * S, 0);
        thrPivot.add(thrCore);
        addSocket(`thruster_fx_${side}`, thrPivot, [0, -0.115 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    }

    if (hasSteamStacks) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stackX = sgn * (L.boilerR * 0.85 + 0.08 * S);
            const stackZ = -L.torsoD * 0.5 - L.boilerR * 0.58;
            const stackGeo = makeLatheProfile([
                [0, 0], [0.044 * S, 0], [0.038 * S, 0.34 * S], [0.054 * S, 0.38 * S],
                [0.054 * S, 0.43 * S], [0.034 * S, 0.43 * S], [0.032 * S, 0.36 * S], [0, 0.36 * S]
            ], 12);
            const stackMesh = makeMesh(`steam_stack_${side}`, stackGeo, matBrass);
            stackMesh.position.set(stackX, trunk.toUpperTorsoY(L.torsoH * 0.62), stackZ);
            trunk.upperTorsoHost.add(stackMesh);
            stackGeo.dispose();

            const flapper = makeMesh(`stack_cap_${side}`, makeRoundedBox(0.088 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, 2.5), matCopper);
            flapper.position.set(stackX, trunk.toUpperTorsoY(L.torsoH * 0.62) + 0.45 * S, stackZ - 0.012 * S);
            flapper.rotation.x = -0.34;
            trunk.upperTorsoHost.add(flapper);

            const pipePts = [
                [sgn * L.boilerR * 0.72, trunk.toUpperTorsoY(L.torsoH * 0.66), stackZ],
                [stackX, trunk.toUpperTorsoY(L.torsoH * 0.64), stackZ]
            ];
            const pipeGeo = makeTaperedTube(pipePts, 0.026 * S, 8, 8);
            trunk.upperTorsoHost.add(makeMesh(`steam_pipe_${side}`, pipeGeo, matCopper));
            pipeGeo.dispose();
        }
    }

    // --- Head: Riveted Diving-Bell Helmet, Binocular Optics & Asymmetric Monocle ---
    const headDomeGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, {
        style: 'combat_helm', chinGuard: false, faceOpenHalfWDeg: 54,
        faceTopElevDeg: 32, faceBotElevDeg: -34, wallThick: 0.024 * S
    }), 0.12);
    const headDome = markNamedPart(makeMesh('head_brass_helm', headDomeGeo, matBrass));
    headDome.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headDome);
    headDomeGeo.dispose();

    const headInner = makeMesh('head_inner_frame', makeRoundedBox(L.headRx * 1.62, L.headH * 0.74, L.headRz * 1.56, 0.08 * S, 2, 2.4), matFrame);
    headInner.position.set(0, L.headH * 0.45, 0.01 * S);
    trunk.headPivot.add(headInner);

    const jawGrille = makeMesh('head_vocoder_jaw', makeRecessedPanel(0.19 * S, 0.105 * S, 0.075 * S, 0.022 * S, 0.032 * S, 0.008 * S), matCopper);
    jawGrille.position.set(0, L.headH * 0.22, L.headRz * 0.78);
    trunk.headPivot.add(jawGrille);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rOptic = (side === 'r' ? 0.068 : 0.056) * S;
        const lensDepth = (side === 'r' ? 0.062 : 0.044) * S;
        const optX = sgn * 0.078 * S;
        const optY = L.headH * 0.47;
        const optZ = L.headRz * 0.76;

        const bezelGeo = makeLatheProfile([[0, 0], [rOptic * 1.15, 0], [rOptic * 1.18, lensDepth], [rOptic * 0.92, lensDepth + 0.012 * S], [0, lensDepth + 0.012 * S]], 14);
        bezelGeo.rotateX(Math.PI * 0.5);
        const eyeBezel = makeMesh(`optic_bezel_${side}`, bezelGeo, matCopper);
        eyeBezel.position.set(optX, optY, optZ);
        bezelGeo.dispose();

        const coreGeo = makeLatheProfile([[0, 0], [rOptic * 0.82, 0], [rOptic * 0.76, 0.014 * S], [0, 0.018 * S]], 12);
        coreGeo.rotateX(Math.PI * 0.5);
        const eyeCore = makeMesh(`optic_glow_${side}`, coreGeo, matGlow, false);
        eyeCore.position.set(optX, optY, optZ + lensDepth - 0.002 * S);
        coreGeo.dispose();

        const domeGeo = makeLatheProfile([[0, 0], [rOptic * 0.86, 0], [rOptic * 0.72, 0.022 * S], [0, 0.030 * S]], 12);
        domeGeo.rotateX(Math.PI * 0.5);
        const eyeGlass = makeMesh(`optic_glass_${side}`, domeGeo, matGlass, false);
        eyeGlass.position.set(optX, optY, optZ + lensDepth + 0.006 * S);
        domeGeo.dispose();

        trunk.headPivot.add(eyeBezel, eyeCore, eyeGlass);
    }

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.28 * S, 0.014 * S, 2, 2.55), 0.12);
    const headCrest = makeMesh('head_crown_crest', crestGeo, matCopper);
    headCrest.position.set(0, L.headH * 0.94, -0.01 * S);
    trunk.headPivot.add(headCrest);
    crestGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.042 * S], [0.036 * S, 0.056 * S], [0, 0.056 * S]], 12);
        earGeo.rotateZ(-sgn * Math.PI * 0.5);
        const earMesh = makeMesh(`head_ear_drum_${side}`, earGeo, matCopper);
        earMesh.position.set(sgn * (L.headRx * 0.92), L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();
    }

    const antGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.016 * S, 0.16 * S], [0.028 * S, 0.19 * S], [0, 0.21 * S]], 10);
    const headAntenna = makeMesh('head_telemetry_coil_r', antGeo, matChrome);
    headAntenna.position.set(-L.headRx * 0.88, L.headH * 0.64, -0.03 * S);
    trunk.headPivot.add(headAntenna);
    antGeo.dispose();

    // --- Arms, Gauntlets, Mitten Hands & Tiered Pauldrons ---
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFrame, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.082 * S, rJoint: 0.068 * S, rEnd: 0.058 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuff = makeMesh(`upper_arm_armor_${side}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.84, clearance: 0.016 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        }), 0.12), matBrass);
        const elbowDrumGeo = makeLatheProfile([[0, -0.058 * S], [0.072 * S, -0.058 * S], [0.076 * S, 0], [0.072 * S, 0.058 * S], [0, 0.058 * S]], 12);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        const elbowDrum = makeMesh(`elbow_drum_${side}`, elbowDrumGeo, matCopper);
        elbowDrum.position.set(0, -L.upperArmLen, 0);
        arm.upperAttachFrame.add(bicepCuff, elbowDrum);
        elbowDrumGeo.dispose();

        const gauntlet = makeMesh(`forearm_gauntlet_${side}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.90, clearance: 0.018 * S, flareTop: 0.012 * S, flareBot: 0.016 * S
        }), 0.12), matBrass);
        const pipeGeo = makeTaperedTube([[sgn * 0.074 * S, -0.04 * S, -0.01 * S], [sgn * 0.078 * S, -L.lowerArmLen * 0.78, -0.01 * S]], 0.015 * S, 8, 8);
        const armPipe = makeMesh(`forearm_pipe_${side}`, pipeGeo, matCopper);
        arm.lowerAttachFrame.add(gauntlet, armPipe);
        pipeGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBrass, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.095 * S, 0.048 * S], [0, 0.068 * S]], 12);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matCopper);
            capMesh.position.set(0, 0.02 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.055 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 36] } : { z: [-36, 8] }
            }));
            const pW = 0.21 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.22 * S, 0.032 * S, 2.4 / Math.max(0.08, pW), 1.4 / Math.max(0.08, 0.22 * S), { oval: 0.76 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.36), 0.035 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRim = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(pW * 0.65, 0.032 * S, 0.19 * S, 0.010 * S, 1, 2.5), matCopper);
            pRim.position.set(sgn * (pW * 0.52), -0.025 * S, 0);
            pRim.rotation.z = -sgn * 0.44;
            pPivot.add(pRim);

            if (pauldronsTier >= 3) {
                const valveGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.055 * S], [0.048 * S, 0.072 * S], [0, 0.078 * S]], 12);
                const valveMesh = makeMesh(`pauldron_valve_${side}`, valveGeo, matChrome);
                valveMesh.position.set(sgn * (pW * 0.34), 0.072 * S, 0);
                pPivot.add(valveMesh);
                valveGeo.dispose();
            }
        }
    }

    // --- Legs, Armor Greaves, Telescoping Knee Pistons & Stabilizer Boots ---
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFrame, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.105 * S, rJoint: 0.084 * S, rEnd: 0.074 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighArmor = makeMesh(`thigh_armor_${side}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.84, clearance: 0.018 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        }), 0.12), matBrass);
        const kneeShield = makeMesh(`knee_shield_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.13 * S, 0.065 * S, 0.022 * S, 2, 2.55), 0.12), matCopper);
        kneeShield.position.set(0, -L.upperLegLen + 0.02 * S, 0.088 * S);
        leg.upperAttachFrame.add(thighArmor, kneeShield);

        const shinArmor = makeMesh(`shin_armor_${side}`, bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.84, clearance: 0.018 * S, flareTop: 0.012 * S, flareBot: 0.018 * S
        }), 0.12), matBrass);
        leg.lowerAttachFrame.add(shinArmor);

        buildTelescopingPiston(
            `knee_piston_${side}`,
            leg.upperAttachFrame, [0, -L.upperLegLen * 0.46, -0.095 * S],
            leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.44, -0.092 * S],
            [0.024 * S, 0.014 * S],
            { cylinder: matCopper, rod: matChrome }
        );

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matBrass, sole: matFrame, hardware: matCopper
        }, { leg, soleH: L.soleH, scale: S * 1.15, hasToeCap: true, hasBuckle: true });
    }

    // --- Standard & Role Sockets + Colliders ---
    addSocket('head_top', trunk.headPivot, [0, L.headH * 1.04, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.08 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.5 - L.boilerR * 1.35], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.torsoW * 0.46, trunk.toUpperTorsoY(L.torsoH * 0.94), 0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_automaton_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_automaton_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}