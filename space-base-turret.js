// Asset: space_base_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: 360-deg slew turret, telescoping elevation piston, prismatic recoil, twin/single railgun, reactor core, radar dish

export const meta = {
    id: 'space_base_turret',
    name: 'Space Base Defense Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'pipe_ports', 'vfx_muzzle'],
    sceneTags: ['space', 'turret', 'defense', 'scifi', 'railgun', 'machinery', 'orbital_base'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'vanguard_cobalt', 'mars_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasSensorDish: { type: 'boolean', group: 'structure', default: true },
        hasShieldCheeks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Twin Railgun',
            values: { colorway: 'orbital_white', accentColor: '', barrelCount: 2, hasSensorDish: true, hasShieldCheeks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Sentry',
            values: { colorway: 'mars_ochre', accentColor: '', barrelCount: 1, hasSensorDish: false, hasShieldCheeks: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Vanguard Battery',
            values: { colorway: 'vanguard_cobalt', accentColor: '', barrelCount: 2, hasSensorDish: true, hasShieldCheeks: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Defense',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', barrelCount: 2, hasSensorDish: true, hasShieldCheeks: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Single-Cannon Siege Unit',
            values: { colorway: 'vanguard_cobalt', accentColor: '#FF9E2C', barrelCount: 1, hasSensorDish: true, hasShieldCheeks: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['space_comm_relay_tower', 'space_cargo_rover', 'space_solar_array', 'space_airlock_bulkhead'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'vanguard_cobalt', 'mars_ochre'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 2, 2);
    const hasSensorDish = options.hasSensorDish !== undefined ? Boolean(options.hasSensorDish) : true;
    const hasShieldCheeks = options.hasShieldCheeks !== undefined ? Boolean(options.hasShieldCheeks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasSensorDish, hasShieldCheeks, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#E4EAF0', trim: '#2F6FD6', frame: '#3A414A', steel: '#B8C4D0', base: '#252A32', glow: '#00E5FF' },
        vanguard_cobalt: { armor: '#2E4F86', trim: '#D4A24C', frame: '#2E343D', steel: '#C2CDD8', base: '#20242C', glow: '#FF9E2C' },
        mars_ochre: { armor: '#C8783C', trim: '#3A414A', frame: '#363230', steel: '#B6BEC6', base: '#2A2624', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelCount,
        plinthH: 0.22 * S,
        rPlinth: 0.96 * S,
        pedestalH: 0.44 * S,
        rPedestal: 0.64 * S,
        slewY: 0.68 * S,
        rSlew: 0.54 * S,
        turretW: 0.94 * S,
        turretH: 0.56 * S,
        turretD: 1.16 * S,
        trunnionLocalY: 0.34 * S,
        trunnionLocalZ: 0.28 * S,
        breechFwdZ: 0.24 * S,
        barrelLen: (barrelCount === 2 ? 1.28 : 1.42) * S,
        rBarrel: (barrelCount === 2 ? 0.068 : 0.095) * S,
        barrelHalfSpread: 0.165 * S,
        muzzleLocalZ: (barrelCount === 2 ? 1.32 : 1.46) * S,
        portX: 0.72 * S,
        portY: 0.42 * S,
        rCore: 0.14 * S,
        rDish: 0.22 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.20, hdrMetalness: 0.35
    });
    const matFrame = makeMat('mat_turret_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlew = makeMat('mat_turret_slew', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_turret_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matOptic = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_slew) matByName.mat_turret_slew.color.set(p.steel);
        if (matByName.mat_turret_base) matByName.mat_turret_base.color.set(p.base);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.35);
            setNightEmissive(matByName.mat_turret_glow, g, 1.65);
        }
    });

    // ---- 1. Static Reinforced Base & Deck Anchor Plinth ----
    const baseGroup = markNamedPart(makeGroup('turret_base_assembly'));
    animGroup.add(baseGroup);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.028 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('turret_base_plinth', plinthGeo, matBase));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.12, 0],
        [L.rPedestal * 1.12, 0.08 * S],
        [L.rPedestal, 0.14 * S],
        [L.rPedestal * 0.92, L.pedestalH - 0.06 * S],
        [L.rPedestal * 0.98, L.pedestalH],
        [0, L.pedestalH]
    ], 16));
    const pedMesh = markNamedPart(makeMesh('turret_pedestal_drum', pedGeo, matFrame));
    pedMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    baseGroup.add(pedMesh);
    pedGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.44 * S, 0.024 * S, 2, L.smoothness));
    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const fx = Math.sin(ang) * (L.rPlinth * 0.88);
        const fz = Math.cos(ang) * (L.rPlinth * 0.88);
        const foot = makeMesh(`turret_outrigger_foot_${i + 1}`, footGeo, matArmor);
        foot.position.set(fx, 0.09 * S, fz);
        foot.rotation.y = ang;
        baseGroup.add(foot);

        const strutStart = [Math.sin(ang) * (L.rPedestal * 0.82), L.plinthH + 0.28 * S, Math.cos(ang) * (L.rPedestal * 0.82)];
        const strutEnd = [Math.sin(ang) * (L.rPlinth * 0.92), 0.14 * S, Math.cos(ang) * (L.rPlinth * 0.92)];
        makeStrutBetween(`turret_outrigger_strut_${i + 1}`, strutStart, strutEnd, [0.048 * S, 0.056 * S], matFrame, { embed: 0.025 * S, parent: baseGroup });

        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.sin(ang) * (L.rPlinth * 0.96), 0.185 * S, Math.cos(ang) * (L.rPlinth * 0.96));
        bolt.rotation.y = ang;
        baseGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.045 * S],
        [0.105 * S, 0.045 * S],
        [0.105 * S, 0.20 * S],
        [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`turret_power_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.85), L.portY, 0);
        baseGroup.add(port);

        const collar = makeMesh(`turret_power_ring_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.115 * S, 0.016 * S, 8, 14), matTrim);
        collar.rotation.y = Math.PI * 0.5;
        collar.position.set(sgn * (L.portX - 0.03 * S), L.portY, 0);
        baseGroup.add(collar);
    }
    flangeGeo.dispose();

    // Rear lower capacitor box strictly below slew deck (zero 360-deg sweep clip)
    const capBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.34 * S, 0.26 * S, 0.024 * S, 2, L.smoothness));
    const capBox = markNamedPart(makeMesh('turret_base_capacitor', capBoxGeo, matArmor));
    capBox.position.set(0, L.plinthH + 0.16 * S, -(L.rPedestal * 0.92));
    baseGroup.add(capBox);
    capBoxGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.036 * S], [0.092 * S, 0.045 * S], [0, 0.045 * S]
    ], 16);
    gaugeBezelGeo.rotateX(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('turret_rear_gauge_bezel', gaugeBezelGeo, matSteel);
    gaugeBezel.position.set(0, L.plinthH + 0.18 * S, -(L.rPedestal * 0.92 + 0.12 * S));
    baseGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matRearGauge = makeCanvasDecal('mat_turret_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.05); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PWR 98%', w * 0.5, h * 0.80, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('turret_rear_gauge_face', gaugeBezel, matRearGauge, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // ---- 2. Rotating Turret Head (360-deg Yaw) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.48), 0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('turret_slew_gear', slewGearGeo, matSlew));
    slewGear.position.set(0, 0.03 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const deckPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSlew * 0.94, 0], [L.rSlew * 0.98, 0.04 * S], [L.rSlew * 0.90, 0.09 * S], [0, 0.09 * S]
    ], 16));
    const deckPlate = makeMesh('turret_turntable_deck', deckPlateGeo, matFrame);
    deckPlate.position.set(0, 0.075 * S, 0);
    turretYawPivot.add(deckPlate);
    deckPlateGeo.dispose();

    const mainHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.055 * S, 2, L.smoothness, 0.88));
    const mainHull = markNamedPart(makeMesh('turret_main_housing', mainHullGeo, matArmor));
    mainHull.position.set(0, 0.36 * S, -0.10 * S);
    turretYawPivot.add(mainHull);
    mainHullGeo.dispose();

    const matStencil = makeCanvasDecal('mat_turret_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C222C';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(16, 20, w - 32, 24);
        ctx2d.fillStyle = '#E8EFF6';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DEF-09', 36, 118, w - 120);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('ORBITAL RAIL BATTERY', 36, 168, w - 72);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
    }, { width: 512, height: 256, alphaTest: 0.25 });

    mountSurfaceDecal('turret_stencil_l', mainHull, matStencil, [0.46 * S, 0.23 * S], {
        face: '+x', offsetUV: [0.06 * S, 0.02 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });
    mountSurfaceDecal('turret_stencil_r', mainHull, matStencil, [0.46 * S, 0.23 * S], {
        face: '-x', offsetUV: [-0.06 * S, 0.02 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Top hatch & recessed heat-sink vents for crisp top_down view
    const topHatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.065 * S, 0.44 * S, 0.055 * S, 0.028 * S, 0.012 * S, { upAxis: '+y' }));
    const topHatch = markNamedPart(makeMesh('turret_top_hatch', topHatchGeo, matTrim));
    topHatch.position.set(0, 0.65 * S, -0.14 * S);
    turretYawPivot.add(topHatch);
    topHatchGeo.dispose();

    const ventFinGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const fin = makeMesh(`turret_top_vent_${v + 1}`, ventFinGeo, matFrame);
        fin.position.set(0, 0.662 * S, -0.44 * S - v * 0.058 * S);
        turretYawPivot.add(fin);
    }
    ventFinGeo.dispose();

    // Twin side trunnion cheeks supporting barrel elevation cradle
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.40 * S, 0.46 * S, 0.024 * S, 2, L.smoothness));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame));
        cheek.position.set(sgn * 0.34 * S, 0.34 * S, 0.28 * S);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]], 12), matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.39 * S, L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();

    if (hasShieldCheeks) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.48 * S, 0.54 * S, 0.022 * S, 2, L.smoothness, 0.92));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`turret_armor_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * 0.52 * S, 0.36 * S, 0.22 * S);
            shield.rotation.y = sgn * 0.18;
            shield.rotation.z = -sgn * 0.14;
            turretYawPivot.add(shield);

            const stripe = makeMesh(`turret_shield_stripe_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.092 * S, 0.09 * S, 0.44 * S, 0.012 * S, 1, 2.5), matTrim);
            stripe.position.set(sgn * 0.525 * S, 0.46 * S, 0.22 * S);
            stripe.rotation.y = sgn * 0.18;
            stripe.rotation.z = -sgn * 0.14;
            turretYawPivot.add(stripe);
        }
        shieldGeo.dispose();
    }

    // ---- 3. Rear Reactor Core (`core_pivot` Hardware Contract) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, 0.34 * S, -0.68 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCylGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rCore * 0.82, -0.10 * S], [L.rCore, -0.06 * S],
        [L.rCore, 0.06 * S], [L.rCore * 0.82, 0.10 * S], [0, 0.10 * S]
    ], 14);
    coreCylGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('turret_reactor_core', coreCylGeo, matGlow, false)));
    coreCylGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.020 * S, 8, 16);
    const cageRing = makeMesh('turret_reactor_cage_ring', cageRingGeo, matSteel);
    corePivot.add(cageRing);
    cageRingGeo.dispose();

    const cageBarGeo = makeRoundedBox(0.03 * S, L.rCore * 2.4, 0.04 * S, 0.008 * S, 1, 2.5);
    for (let c = 0; c < 2; c++) {
        const bar = makeMesh(`turret_reactor_cage_bar_${c + 1}`, cageBarGeo, matFrame);
        bar.rotation.z = (c * Math.PI) * 0.5 + Math.PI * 0.25;
        bar.position.z = -0.04 * S;
        corePivot.add(bar);
    }
    cageBarGeo.dispose();

    // ---- 4. Hero Asymmetry: Radar Dish & Telemetry Mast on Turret Roof ----
    const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.052 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    beaconBase.position.set(0.32 * S, 0.63 * S, -0.34 * S);
    const beaconBulb = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(0.32 * S, 0.70 * S, -0.34 * S);
    turretYawPivot.add(beaconBase, beaconBulb);

    makeStrutBetween('turret_comm_antenna', [0.34 * S, 0.62 * S, -0.50 * S], [0.38 * S, 1.12 * S, -0.58 * S], [0.018 * S, 0.008 * S], matSteel, { embed: 0.02 * S, parent: turretYawPivot });

    if (hasSensorDish) {
        const dishMast = makeMesh('turret_radar_mast', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.048 * S, 0.20 * S], [0, 0.20 * S]], 10), matFrame);
        dishMast.position.set(-0.34 * S, 0.62 * S, -0.26 * S);
        turretYawPivot.add(dishMast);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [-0.34 * S, 0.84 * S, -0.26 * S], {
            role: 'radar_scanner', order: 'YXZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishGeo = makeLatheProfile([
            [0, -0.02 * S], [L.rDish * 0.55, -0.01 * S], [L.rDish, 0.075 * S],
            [L.rDish * 0.92, 0.088 * S], [L.rDish * 0.48, 0.018 * S], [0, 0.012 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.5 - 0.28);
        const dishMesh = markNamedPart(makeMesh('turret_radar_dish', dishGeo, matArmor));
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('turret_radar_feed', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.016 * S, 0.14 * S], [0.030 * S, 0.17 * S], [0, 0.18 * S]], 10), matSteel);
        feedHorn.rotation.x = Math.PI * 0.5 - 0.28;
        feedHorn.position.set(0, 0.02 * S, 0.01 * S);
        radarPivot.add(feedHorn);
    }

    // ---- 5. Barrel Pitch Assembly & Telescoping Elevation Piston ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    }));

    const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.44 * S, 0.036 * S, 2, L.smoothness));
    const mantletMesh = markNamedPart(makeMesh('turret_gun_mantlet', mantletGeo, matArmor));
    mantletMesh.position.set(0, 0.01 * S, 0.04 * S);
    barrelPitchPivot.add(mantletMesh);
    mantletGeo.dispose();

    // Targeting optic pod mounted atop mantlet
    const opticHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.15 * S, 0.24 * S, 0.022 * S, 2, L.smoothness));
    const opticHousing = markNamedPart(makeMesh('turret_optic_pod', opticHousingGeo, matFrame));
    opticHousing.position.set(0, 0.21 * S, 0.08 * S);
    barrelPitchPivot.add(opticHousing);
    opticHousingGeo.dispose();

    const opticEmitter = makeMesh('turret_optic_core', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    opticEmitter.position.set(0, 0.21 * S, 0.18 * S);
    const opticLens = makeMesh('turret_optic_lens', new THREE.SphereGeometry(0.056 * S, 12, 8), matOptic, false);
    opticLens.scale.set(1, 1, 0.48);
    opticLens.position.set(0, 0.21 * S, 0.202 * S);
    barrelPitchPivot.add(opticEmitter, opticLens);

    // Coupled hydraulic elevation actuator (`look_at_pair`)
    buildTelescopingPiston(
        'elev_piston',
        turretYawPivot, [0, 0.14 * S, 0.38 * S],
        barrelPitchPivot, [0, -0.13 * S, 0.20 * S],
        [0.038 * S, 0.022 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.022 * S, maxStrokeRatio: 0.45 }
    );

    // ---- 6. Prismatic Recoil Assembly & Railgun Barrels ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.breechFwdZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.22 * S, 0] }, defaultOpenRatio: 0
    }));

    const barrelOffsetsX = barrelCount === 2 ? [-L.barrelHalfSpread, L.barrelHalfSpread] : [0];
    const barrelLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.38, 0],
        [L.rBarrel * 1.38, L.barrelLen * 0.26],
        [L.rBarrel * 1.08, L.barrelLen * 0.30],
        [L.rBarrel * 1.02, L.barrelLen * 0.84],
        [L.rBarrel * 1.34, L.barrelLen * 0.88],
        [L.rBarrel * 1.34, L.barrelLen],
        [L.rBarrel * 0.62, L.barrelLen],
        [0, L.barrelLen - 0.05 * S]
    ], 14);
    barrelLatheGeo.rotateX(Math.PI * 0.5);

    const railShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.15, L.rBarrel * 0.72, L.barrelLen * 0.58, 0.014 * S, 2, L.smoothness));
    const railCoilGeo = makeRoundedBox(L.rBarrel * 1.42, 0.026 * S, L.barrelLen * 0.48, 0.006 * S, 1, 2.5);
    const muzzleBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrel * 2.55, L.rBarrel * 2.25, 0.19 * S, 0.018 * S, 2, L.smoothness));

    for (const [idx, bx] of barrelOffsetsX.entries()) {
        const tag = barrelCount === 2 ? (idx === 0 ? 'r' : 'l') : 'main';
        const barrel = markNamedPart(makeMesh(`turret_rail_barrel_${tag}`, barrelLatheGeo, matSteel));
        barrel.position.set(bx, 0, -0.02 * S);
        recoilPivot.add(barrel);

        for (const sy of [-1, 1]) {
            const shroud = makeMesh(`turret_rail_shroud_${tag}_${sy > 0 ? 'top' : 'bot'}`, railShroudGeo, matArmor);
            shroud.position.set(bx, sy * (L.rBarrel * 1.06), L.barrelLen * 0.44);
            recoilPivot.add(shroud);
        }

        const coil = makeMesh(`turret_plasma_coil_${tag}`, railCoilGeo, matGlow, false);
        coil.position.set(bx, L.rBarrel * 0.72, L.barrelLen * 0.46);
        recoilPivot.add(coil);

        const muzzle = markNamedPart(makeMesh(`turret_muzzle_brake_${tag}`, muzzleBlockGeo, matFrame));
        muzzle.position.set(bx, 0, L.barrelLen - 0.07 * S);
        recoilPivot.add(muzzle);
    }
    barrelLatheGeo.dispose();
    railShroudGeo.dispose();
    railCoilGeo.dispose();
    muzzleBlockGeo.dispose();

    if (barrelCount === 2) {
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelHalfSpread * 2.45, 0.14 * S, 0.16 * S, 0.020 * S, 2, L.smoothness));
        const yoke = makeMesh('turret_barrel_yoke', yokeGeo, matTrim);
        yoke.position.set(0, 0, L.barrelLen * 0.34);
        recoilPivot.add(yoke);
        yokeGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_turret_base', type: 'box', parentNode: baseGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_turret_housing', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(barrelPitchPivot, { name: 'col_turret_barrel', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}