// Asset: mining_walker_strider | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (4-Legged Articulated Strider + Elevated Mining Bore Turret)

export const meta = {
    id: 'mining_walker_strider',
    name: 'Mining Walker Strider',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['articulated_walker', 'rotating_turret', 'mining_rig', 'cockpit_cab'],
    sceneTags: ['mech', 'walker', 'strider', 'mining', 'industrial', 'scifi', 'excavator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_yellow', options: ['industrial_yellow', 'cobalt_excavator', 'rust_frontier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasOrePods: { type: 'boolean', group: 'structure', default: true },
        hasDrillShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Strider', values: { colorway: 'industrial_yellow', accentColor: '', legSpread: 1.0, hasOrePods: true, hasDrillShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Bore', values: { colorway: 'industrial_yellow', accentColor: '', legSpread: 0.85, hasOrePods: false, hasDrillShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Deep-Core Rig', values: { colorway: 'rust_frontier', accentColor: '', legSpread: 1.2, hasOrePods: true, hasDrillShroud: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Subterranean Night', values: { colorway: 'cobalt_excavator', accentColor: '#00E5FF', legSpread: 1.05, hasOrePods: true, hasDrillShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Trench Walker', values: { colorway: 'cobalt_excavator', accentColor: '#FF9E2C', legSpread: 1.15, hasOrePods: false, hasDrillShroud: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ore_extractor_drill', 'exoplanet_cargo_rover', 'mining_beacon_pylon', 'heavy_ore_container'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, buildMechanicalLeg, buildTelescopingPiston, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_yellow', 'cobalt_excavator', 'rust_frontier'], 'industrial_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const hasOrePods = options.hasOrePods !== undefined ? Boolean(options.hasOrePods) : true;
    const hasDrillShroud = options.hasDrillShroud !== undefined ? Boolean(options.hasDrillShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasOrePods, hasDrillShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_yellow: { armor: '#E0A422', trim: '#3B424C', frame: '#2B3038', chrome: '#C0CCD8', rubber: '#23272E', glow: '#FF9E2C', ore: '#00E5FF', stripe: '#1E2228' },
        cobalt_excavator: { armor: '#2E68B8', trim: '#D8DFE8', frame: '#29303B', chrome: '#C8D4E0', rubber: '#22262C', glow: '#00E5FF', ore: '#FF9E2C', stripe: '#E8A825' },
        rust_frontier: { armor: '#C2532B', trim: '#4A433D', frame: '#2C2826', chrome: '#D4A24C', rubber: '#262320', glow: '#FF7B29', ore: '#42E695', stripe: '#E4C478' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 1.32 * S,
        hullW: 1.12 * S,
        hullH: 0.44 * S,
        hullD: 1.38 * S,
        cabW: 0.72 * S,
        cabH: 0.42 * S,
        cabD: 0.56 * S,
        cabZ: 0.68 * S,
        cabY: 0.14 * S,
        cockpitRoofY: 0.36 * S,
        rCoxa: 0.60 * S,
        rKnee: 1.18 * S * legSpread,
        rFoot: 1.62 * S * legSpread,
        footPadH: 0.12 * S,
        turretZ: -0.06 * S,
        barrelLen: 1.12 * S,
        rTank: 0.115 * S,
        rGauge: 0.085 * S,
        hasOrePods: hasOrePods ? 1 : 0,
        hasDrillShroud: hasDrillShroud ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.52;
    const matArmor = makeMat('mat_strider_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.26, metalness: 0.24, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_strider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.58,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_strider_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_strider_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_strider_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_strider_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_strider_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matOre = makeMat('mat_strider_ore', 'emissive_core', {
        color: pal.ore, roughness: 0.18, metalness: 0.14,
        emissive: pal.ore, emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: pal.ore, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.ore, nightEmissiveIntensity: 1.15
    });

    const matHullDecal = makeCanvasDecal('mat_strider_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, 18, w - 28, 38);
        ctx.fillStyle = pal.armor;
        for (let x = -40; x < w + 40; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 18);
            ctx.lineTo(x + 24, 18);
            ctx.lineTo(x + 6, 56);
            ctx.lineTo(x - 18, 56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('STRIDER-04', 28, h * 0.56, w - 56);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('DEEP-CORE EXCAVATION', 28, h * 0.80, w - 56);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });

    const matGaugeDecal = makeCanvasDecal('mat_strider_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 8 ? '#FF3B6B' : '#E2ECF4';
            ctx.lineWidth = i % 2 === 0 ? 10 : 5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.68), cy + Math.sin(a) * (r * 0.68));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.6) * (r * 0.72), cy + Math.sin(-0.6) * (r * 0.72));
        ctx.stroke();
        ctx.fillStyle = '#C0CCD8';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E2ECF4';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.46, r * 1.1);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.18, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_strider_armor) matByName.mat_strider_armor.color.set(p.armor);
        if (matByName.mat_strider_trim) matByName.mat_strider_trim.color.set(p.trim);
        if (matByName.mat_strider_frame) matByName.mat_strider_frame.color.set(p.frame);
        if (matByName.mat_strider_chrome) matByName.mat_strider_chrome.color.set(p.chrome);
        if (matByName.mat_strider_glow) {
            matByName.mat_strider_glow.color.set(g);
            setDayEmissive(matByName.mat_strider_glow, g, 0.35);
            setNightEmissive(matByName.mat_strider_glow, g, 1.55);
        }
        if (matByName.mat_strider_ore) {
            matByName.mat_strider_ore.color.set(p.ore);
            setDayEmissive(matByName.mat_strider_ore, p.ore, 0.28);
            setNightEmissive(matByName.mat_strider_ore, p.ore, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 12], y: [-14, 14], z: [-12, 12] }
    }));

    const hullCore = markNamedPart(makeMesh(
        'strider_hull_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.055 * S, 2, smooth), 0.12),
        matArmor
    ));
    chassisPivot.add(hullCore);

    const bellySkid = makeMesh('hull_belly_skid', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.12 * S, L.hullD * 0.88, 0.03 * S, 2, smooth)), matFrame);
    bellySkid.position.set(0, -L.hullH * 0.5 - 0.03 * S, 0);
    const upperDeck = makeMesh('hull_upper_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.90, 0.08 * S, L.hullD * 0.86, 0.025 * S, 2, smooth)), matTrim);
    upperDeck.position.set(0, L.hullH * 0.5 + 0.015 * S, -0.04 * S);
    chassisPivot.add(bellySkid, upperDeck);

    mountSurfaceDecal('hull_decal_l', hullCore, matHullDecal, [0.56 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto' });
    mountSurfaceDecal('hull_decal_r', hullCore, matHullDecal, [0.56 * S, 0.24 * S], { face: '-x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto' });

    // Forward Armored Cockpit Cab (+Z)
    const cabBase = markNamedPart(makeMesh('cockpit_cab_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.045 * S, 2, smooth, 0.88), 0.12), matArmor));
    cabBase.position.set(0, L.cabY, L.cabZ);
    const cabRecess = makeMesh('cockpit_viewport_bay', makeRecessedPanel(L.cabW * 0.82, L.cabH * 0.56, 0.16 * S, 0.035 * S, 0.10 * S, 0.012 * S), matFrame);
    cabRecess.position.set(0, L.cabY + 0.04 * S, L.cabZ + L.cabD * 0.5 - 0.04 * S);
    const cabGlass = makeMesh('cockpit_canopy_glass', makeRoundedBox(L.cabW * 0.72, L.cabH * 0.44, 0.035 * S, 0.014 * S, 2, 2.3), matGlass, false);
    cabGlass.position.set(0, L.cabY + 0.04 * S, L.cabZ + L.cabD * 0.5 + 0.025 * S);
    cabGlass.rotation.x = -0.18;
    const seatBase = makeMesh('cockpit_seat_base', makeRoundedBox(0.28 * S, 0.08 * S, 0.26 * S, 0.02 * S, 2, 2.4), matTrim);
    seatBase.position.set(0, L.cabY - 0.08 * S, L.cabZ - 0.06 * S);
    const seatBack = makeMesh('cockpit_seat_back', makeRoundedBox(0.26 * S, 0.26 * S, 0.07 * S, 0.02 * S, 2, 2.4), matTrim);
    seatBack.position.set(0, L.cabY + 0.04 * S, L.cabZ - 0.16 * S);
    const hudBar = makeMesh('cockpit_hud_console', makeRoundedBox(0.36 * S, 0.06 * S, 0.05 * S, 0.012 * S, 2, 2.4), matGlow, false);
    hudBar.position.set(0, L.cabY - 0.02 * S, L.cabZ + 0.16 * S);
    chassisPivot.add(cabBase, cabRecess, cabGlass, seatBase, seatBack, hudBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lampHousing = makeMesh(`worklight_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.14 * S, 0.022 * S, 2, smooth)), matFrame);
        lampHousing.position.set(sgn * (L.cabW * 0.5 + 0.06 * S), L.cabY + 0.06 * S, L.cabZ + 0.10 * S);
        const lampLens = makeMesh(`worklight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.07 * S, 0.03 * S, 0.01 * S, 2, 2.4), matGlow, false);
        lampLens.position.set(sgn * (L.cabW * 0.5 + 0.06 * S), L.cabY + 0.06 * S, L.cabZ + 0.175 * S);
        chassisPivot.add(lampHousing, lampLens);
        makeStrutBetween(`cab_rollbar_${tag}`, [sgn * (L.cabW * 0.44), L.cabY - 0.14 * S, L.cabZ + 0.24 * S], [sgn * (L.cabW * 0.40), L.cockpitRoofY + 0.02 * S, L.cabZ - 0.16 * S], 0.024 * S, matFrame, { parent: chassisPivot });
    }

    // Rear Slatted Ore Hopper & Raw Ore Chunks (-Z)
    const hopperShell = markNamedPart(makeMesh('rear_ore_hopper', makeRecessedPanel(0.76 * S, 0.30 * S, 0.52 * S, 0.055 * S, 0.18 * S, 0.015 * S, { upAxis: '+y' }), matTrim));
    hopperShell.position.set(0, L.hullH * 0.5 + 0.02 * S, -L.hullD * 0.5 - 0.12 * S);
    const hopperBed = makeMesh('rear_ore_hopper_bed', makeRoundedBox(0.64 * S, 0.10 * S, 0.40 * S, 0.02 * S, 2, 2.4), matFrame);
    hopperBed.position.set(0, L.hullH * 0.5 - 0.02 * S, -L.hullD * 0.5 - 0.12 * S);
    chassisPivot.add(hopperShell, hopperBed);

    const oreOffsets = [[-0.14, 0.07, -0.05], [0.12, 0.08, 0.04], [0.0, 0.06, -0.10]];
    for (const [i, [ox, oy, oz]] of oreOffsets.entries()) {
        const oreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.095 * S, { wSeg: 6, hSeg: 5, amp: 0.26, freq: 2.2, seed: 31 + i * 7 })), 0.14);
        const oreMesh = makeMesh(`hopper_ore_chunk_${i + 1}`, oreGeo, matOre);
        oreMesh.position.set(ox * S, L.hullH * 0.5 + oy * S, -L.hullD * 0.5 - 0.12 * S + oz * S);
        oreMesh.rotation.set(rand() * 0.4, rand() * 3.1, rand() * 0.4);
        chassisPivot.add(oreMesh);
    }

    // Rear Dual Cooling Vents & Pressure Gauge Manifold (-Z Back-3/4 Polish)
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`rear_cooling_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.09 * S, 0.028 * S, 0.04 * S, 0.008 * S), matFrame);
        vent.rotation.y = Math.PI;
        vent.position.set(sgn * 0.28 * S, -0.04 * S, -L.hullD * 0.5 - 0.02 * S);
        chassisPivot.add(vent);
    }
    const gaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.88, 0.068 * S], [0, 0.068 * S]], 16);
    gaugeGeo.rotateX(-Math.PI * 0.5);
    const gaugeDrum = makeMesh('rear_pressure_gauge', gaugeGeo, matChrome);
    gaugeDrum.position.set(0, -0.06 * S, -L.hullD * 0.5 - 0.01 * S);
    chassisPivot.add(gaugeDrum);
    gaugeGeo.dispose();
    mountSurfaceDecal('rear_gauge_dial', gaugeDrum, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], { face: '-z', shape: 'circle', surfaceOffset: 0.004 * S });

    // Asymmetric Hull Accents (Port Hydraulic Fuel Tank + Starboard Battery Pack, strictly below turret deck)
    const tankGeo = makeLatheProfile([[0, -0.26 * S], [L.rTank * 0.72, -0.25 * S], [L.rTank, -0.18 * S], [L.rTank, 0.18 * S], [L.rTank * 0.72, 0.25 * S], [0, 0.26 * S]], 14);
    tankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('port_hydraulic_tank', tankGeo, matTrim);
    fuelTank.position.set(L.hullW * 0.5 + 0.09 * S, -0.06 * S, -0.26 * S);
    chassisPivot.add(fuelTank);
    tankGeo.dispose();
    for (const tz of [-0.14, 0.14]) {
        const strap = makeMesh(`port_tank_strap_${tz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.24 * S, 0.25 * S, 0.04 * S, 0.008 * S, 1, 2.5), matFrame);
        strap.position.set(L.hullW * 0.5 + 0.08 * S, -0.06 * S, -0.26 * S + tz * S);
        chassisPivot.add(strap);
    }
    const battPack = makeMesh('starboard_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.42 * S, 0.025 * S, 2, smooth)), matFrame);
    battPack.position.set(-L.hullW * 0.5 - 0.07 * S, -0.05 * S, -0.24 * S);
    const battLed = makeMesh('starboard_battery_led', makeRoundedBox(0.03 * S, 0.04 * S, 0.24 * S, 0.008 * S, 1, 2.4), matGlow, false);
    battLed.position.set(-L.hullW * 0.5 - 0.165 * S, 0.0 * S, -0.24 * S);
    chassisPivot.add(battPack, battLed);

    // 4 Articulated High-Clearance Strider Legs + Telescoping Hydraulic Knee Pistons
    let sampleLegLen = 1.45 * S;
    const legAngles = [['l', 1, 42], ['l', 2, 138], ['r', 1, -42], ['r', 2, -138]];
    for (const [side, idx, degA] of legAngles) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad), cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.05 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, 0.34 * S, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + L.footPadH * 0.5, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaHousing = makeMesh(`coxa_housing_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.038 * S, 2, smooth)), matFrame);
        const coxaCollar = makeMesh(`coxa_collar_${side}${idx}`, makeRoundedBox(0.18 * S, 0.14 * S, 0.16 * S, 0.025 * S, 2, smooth), matTrim);
        coxaCollar.position.set(0, 0.08 * S, 0.04 * S);
        leg.coxaPivot.add(coxaHousing, coxaCollar);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.085 * S, 0.072 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(`femur_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.16 * S, leg.femurLength * 0.72, 0.032 * S, 2, smooth), 0.12), matArmor);
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.045 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        const femurTrim = makeMesh(`femur_trim_${side}${idx}`, makeRoundedBox(0.21 * S, 0.055 * S, leg.femurLength * 0.36, 0.015 * S, 2, smooth), matTrim);
        femurTrim.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.055 * S, leg.femurEndLocal[2] * 0.5);
        femurTrim.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor, femurTrim);

        const kneeDrumGeo = makeLatheProfile([[0, -0.11 * S], [0.11 * S, -0.11 * S], [0.12 * S, 0], [0.11 * S, 0.11 * S], [0, 0.11 * S]], 14);
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${side}${idx}`, kneeDrumGeo, matFrame);
        kneeDrumGeo.dispose();
        const kneeShield = makeMesh(`knee_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.22 * S, 0.036 * S, 2, smooth), 0.12), matArmor);
        kneeShield.position.set(0, 0.045 * S, 0.055 * S);
        leg.kneePivot.add(kneeDrum, kneeShield);

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.072 * S, 0.052 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaArmor = makeMesh(`tibia_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, leg.tibiaLength * 0.54, 0.17 * S, 0.028 * S, 2, smooth), 0.12), matArmor);
        tibiaArmor.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5, leg.footEndLocal[2] * 0.5 + 0.055 * S);
        tibiaArmor.rotation.x = -tibiaTilt;

        const footCore = makeMesh(`foot_pad_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.footPadH * 0.72, 0.34 * S, 0.028 * S, 2, smooth)), matFrame);
        footCore.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.015 * S, leg.footEndLocal[2]);
        const footSole = makeMesh(`foot_rubber_sole_${side}${idx}`, makeRoundedBox(0.26 * S, L.footPadH * 0.42, 0.32 * S, 0.018 * S, 2, 2.4), matRubber);
        footSole.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - L.footPadH * 0.29, leg.footEndLocal[2]);
        const footToe = makeMesh(`foot_toe_claw_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.08 * S, 0.15 * S, 0.02 * S, 2, smooth)), matArmor);
        footToe.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.01 * S, leg.footEndLocal[2] + 0.17 * S);
        const footHeel = makeMesh(`foot_heel_spur_${side}${idx}`, makeRoundedBox(0.15 * S, 0.07 * S, 0.12 * S, 0.018 * S, 2, smooth), matTrim);
        footHeel.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.015 * S, leg.footEndLocal[2] - 0.16 * S);
        leg.kneePivot.add(tibiaArmor, footCore, footSole, footToe, footHeel);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost, [0, leg.femurEndLocal[1] * 0.46 - 0.09 * S, leg.femurEndLocal[2] * 0.46],
            leg.kneePivot, [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.04 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // Self-Shot-Safe Elevated Dorsal Mining Laser / Rotary Bore Turret
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.hullH * 0.5 + 0.04 * S,
        turretZ: L.turretZ,
        cockpitRoofY: L.cockpitRoofY + 0.04 * S,
        frontDeckY: L.hullH * 0.5 + 0.06 * S,
        trunnionHeight: 0.24 * S,
        cradleHalfW: 0.26 * S,
        recoilStroke: 0.20 * S
    }, { frame: matFrame, trim: matTrim, armor: matArmor });
    markNamedPart(turret.turretYaw);

    const turretBody = makeMesh('turret_main_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.28 * S, 0.78 * S, 0.045 * S, 2, smooth), 0.12), matArmor);
    turretBody.position.set(0, 0.12 * S, -0.06 * S);
    const turretCounterweight = makeMesh('turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.24 * S, 0.032 * S, 2, smooth)), matTrim);
    turretCounterweight.position.set(0, 0.13 * S, -0.46 * S);
    const turretOptic = makeMesh('turret_scanner_pod', makeRecessedPanel(0.18 * S, 0.14 * S, 0.22 * S, 0.024 * S, 0.045 * S, 0.01 * S), matFrame);
    turretOptic.position.set(0.24 * S, 0.31 * S, 0.14 * S);
    const turretOpticLens = makeMesh('turret_scanner_lens', makeRoundedBox(0.11 * S, 0.075 * S, 0.03 * S, 0.01 * S, 2, 2.4), matGlow, false);
    turretOpticLens.position.set(0.24 * S, 0.31 * S, 0.245 * S);
    const commsMast = makeMesh('turret_seismic_mast', makeRoundedBox(0.032 * S, 0.44 * S, 0.032 * S, 0.008 * S, 1, 2.6), matFrame);
    commsMast.position.set(-0.24 * S, 0.44 * S, -0.32 * S);
    const commsBeacon = makeMesh('turret_beacon_tip', makeRoundedBox(0.06 * S, 0.06 * S, 0.06 * S, 0.016 * S, 2, 2.4), matGlow, false);
    commsBeacon.position.set(-0.24 * S, 0.67 * S, -0.32 * S);
    turret.turretYaw.add(turretBody, turretCounterweight, turretOptic, turretOpticLens, commsMast, commsBeacon);

    // Mining Plasma-Bore Receiver + Spinning Rotary Drill Collar
    const receiverW = Math.min(0.36 * S, turret.cradleInnerHalfW * 1.78);
    const boreReceiver = makeMesh('bore_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.22 * S, 0.52 * S, 0.032 * S, 2, smooth), 0.12), matTrim);
    boreReceiver.position.set(0, 0, 0.18 * S);
    const boreBarrelGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.42 * S],
        [0.072 * S, 0.46 * S], [0.072 * S, L.barrelLen * 0.88],
        [0.098 * S, L.barrelLen * 0.92], [0.098 * S, L.barrelLen], [0, L.barrelLen]
    ], 14);
    boreBarrelGeo.rotateX(Math.PI * 0.5);
    const boreBarrel = makeMesh('bore_main_barrel', boreBarrelGeo, matFrame);
    boreBarrelGeo.dispose();
    const boreCoreRing = makeMesh('bore_emitter_ring', makeRoundedBox(0.14 * S, 0.14 * S, 0.06 * S, 0.024 * S, 2, 2.4), matGlow, false);
    boreCoreRing.position.set(0, 0, L.barrelLen - 0.04 * S);
    turret.recoilPivot.add(boreReceiver, boreBarrel, boreCoreRing);

    const drillRotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turret.recoilPivot, [0, 0, 0.58 * S], {
        role: 'drill_auger', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 96, spinAxis: 'z' }
    }));
    const collarGeo = makeLatheProfile([[0, -0.08 * S], [0.125 * S, -0.08 * S], [0.14 * S, 0], [0.11 * S, 0.14 * S], [0, 0.14 * S]], 12);
    collarGeo.rotateX(Math.PI * 0.5);
    drillRotorPivot.add(makeMesh('bore_rotary_collar', collarGeo, matChrome));
    collarGeo.dispose();
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const tooth = makeMesh(`bore_cutter_fin_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.11 * S, 0.24 * S, 0.01 * S, 1, 2.5)), matArmor);
        tooth.position.set(Math.cos(ang) * 0.12 * S, Math.sin(ang) * 0.12 * S, 0.04 * S);
        tooth.rotation.z = ang - Math.PI * 0.5;
        drillRotorPivot.add(tooth);
    }

    if (hasDrillShroud) {
        const shroudTop = makeMesh('bore_heat_shroud_top', bakeConvexEdgeHighlight(makeRoundedBox(receiverW * 0.88, 0.06 * S, 0.44 * S, 0.015 * S, 2, smooth)), matArmor);
        shroudTop.position.set(0, 0.14 * S, 0.36 * S);
        const shroudBot = makeMesh('bore_heat_shroud_bot', makeRoundedBox(receiverW * 0.72, 0.055 * S, 0.36 * S, 0.014 * S, 2, smooth), matFrame);
        shroudBot.position.set(0, -0.135 * S, 0.34 * S);
        turret.recoilPivot.add(shroudTop, shroudBot);
    }

    if (hasOrePods) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = makeMesh(`seismic_charge_pod_${tag}`, makeRecessedPanel(0.22 * S, 0.22 * S, 0.44 * S, 0.028 * S, 0.07 * S, 0.012 * S), matArmor);
            pod.position.set(sgn * 0.46 * S, 0.15 * S, -0.06 * S);
            const podBracket = makeMesh(`seismic_pod_mount_${tag}`, makeRoundedBox(0.10 * S, 0.12 * S, 0.24 * S, 0.016 * S, 2, smooth), matFrame);
            podBracket.position.set(sgn * 0.34 * S, 0.14 * S, -0.06 * S);
            turret.turretYaw.add(pod, podBracket);
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0, L.barrelLen + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('driver_seat', chassisPivot, [0, L.cabY - 0.04 * S, L.cabZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.hullH * 0.5 + 0.14 * S, -L.hullD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(hullCore, { name: 'col_strider_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretBody, { name: 'col_strider_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });
    addAutoCollider(animGroup, { name: 'col_strider_bounds', type: 'capsule', parentNode: animGroup, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { legLength: Number(sampleLegLen.toFixed(4)), hipHeight: Number(L.hipY.toFixed(4)), stridePhaseCount: 4 }
    });
}