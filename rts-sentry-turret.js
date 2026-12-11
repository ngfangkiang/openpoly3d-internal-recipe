// Asset: rts_sentry_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rts_sentry_turret',
    name: 'RTS Sentry Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'recoil_fire', 'night_beacon'],
    sceneTags: ['turret', 'sentry', 'rts', 'defense', 'base', 'sci_fi', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_dominion', 'desert_aegis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelConfig: { type: 'select', group: 'structure', default: 'twin_autocannon', options: ['twin_autocannon', 'heavy_single', 'quad_rotary'] },
        hasSensorPodAndShield: { type: 'boolean', group: 'structure', default: true },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Twin Sentry',
            values: { colorway: 'vanguard_blue', accentColor: '', barrelConfig: 'twin_autocannon', hasSensorPodAndShield: true, towerHeight: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bunker Cannon',
            values: { colorway: 'desert_aegis', accentColor: '', barrelConfig: 'heavy_single', hasSensorPodAndShield: false, towerHeight: 0.85, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dominion Quad Bastion',
            values: { colorway: 'crimson_dominion', accentColor: '', barrelConfig: 'quad_rotary', hasSensorPodAndShield: true, towerHeight: 1.25, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Sentry',
            values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', barrelConfig: 'twin_autocannon', hasSensorPodAndShield: true, towerHeight: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Rotary Gun',
            values: { colorway: 'desert_aegis', accentColor: '#FF9E2C', barrelConfig: 'quad_rotary', hasSensorPodAndShield: false, towerHeight: 0.95, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_command_bunker', 'rts_radar_relay', 'rts_supply_depot', 'rts_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_dominion', 'desert_aegis'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelConfig = pick(options.barrelConfig, ['twin_autocannon', 'heavy_single', 'quad_rotary'], 'twin_autocannon');
    const hasSensorPodAndShield = options.hasSensorPodAndShield !== undefined ? Boolean(options.hasSensorPodAndShield) : true;
    const towerHeight = clamp(options.towerHeight, 0.85, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelConfig, hasSensorPodAndShield, towerHeight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { armor: '#2F6FD6', trim: '#38414E', concrete: '#6A727E', steel: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', stencil: '#E6EDF3' },
        crimson_dominion: { armor: '#C93B4B', trim: '#2E333C', concrete: '#5E646E', steel: '#B4BEC8', brass: '#D4A24C', glow: '#FF9E2C', stencil: '#FFF6E5' },
        desert_aegis: { armor: '#C8A670', trim: '#46423C', concrete: '#7D766A', steel: '#AEB8C2', brass: '#C8923E', glow: '#3FB950', stencil: '#2B2620' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pedH = 1.22 * towerHeight * S;
    const plinthH = 0.28 * S;
    const collarH = 0.16 * S;
    const yawPivotY = plinthH + pedH + collarH - 0.04 * S;

    const L = strictLayout({
        S,
        rPlinth: 1.24 * S,
        plinthH,
        pedW: 1.26 * S,
        pedH,
        pedD: 1.26 * S,
        pedTaper: 0.84,
        collarH,
        rCollar: 0.56 * S,
        yawPivotY,
        rSlew: 0.52 * S,
        headW: 1.02 * S,
        headH: 0.64 * S,
        headD: 1.18 * S,
        pitchLocalY: 0.36 * S,
        pitchLocalZ: 0.44 * S,
        recoilLocalZ: 0.24 * S,
        recoilStroke: 0.16 * S,
        barrelLen: (barrelConfig === 'heavy_single' ? 1.48 : barrelConfig === 'quad_rotary' ? 1.32 : 1.38) * S,
        rBarrel: (barrelConfig === 'heavy_single' ? 0.095 : barrelConfig === 'quad_rotary' ? 0.042 : 0.058) * S,
        rGauge: 0.095 * S,
        rBeacon: 0.072 * S,
        hasSensorPodAndShield
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.38, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSlewRing = makeMat('mat_turret_slew_ring', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: '#262B33', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matOptic = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#1A2D3E', roughness: 0.10, metalness: 0.28, hdrClearcoat: 0.85
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.trim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_slew_ring) matByName.mat_turret_slew_ring.color.set(p.steel);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.32);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    // ---- 1. Static Octagonal Plinth & Anchors (animGroup) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.62],
        [L.rPlinth * 0.90, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('turret_plinth', plinthGeo, matConcrete));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.44 * S, 0.03 * S, 2, 2.45, 0.86));
    const padGeo = makeRoundedBox(0.36 * S, 0.06 * S, 0.48 * S, 0.015 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0.030 * S, 0.048 * S], [0, 0.048 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const dist = L.rPlinth * 0.78;
        const ox = Math.sin(ang) * dist;
        const oz = Math.cos(ang) * dist;

        const pad = makeMesh(`turret_outrigger_pad_${i + 1}`, padGeo, matRubber);
        pad.position.set(ox, 0.03 * S, oz);
        pad.rotation.y = ang;
        const foot = makeMesh(`turret_outrigger_${i + 1}`, outriggerGeo, matFrame);
        foot.position.set(ox, 0.15 * S, oz);
        foot.rotation.y = ang;
        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (dist + 0.08 * S), 0.255 * S, Math.cos(ang) * (dist + 0.08 * S));
        animGroup.add(pad, foot, bolt);
    }
    outriggerGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Tapered Pedestal Shaft, Buttresses, Recessed Hatch & Rear Pack ----
    const pedBaseY = L.plinthH - 0.025 * S;
    const pedMesh = markNamedPart(makeMesh(
        'turret_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.08 * S, 2, 2.45, L.pedTaper)),
        matArmor
    ));
    pedMesh.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedMesh);

    const buttressPts = [
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.14 * S],
        [0.10 * S, L.pedH * 0.68], [0, L.pedH * 0.68]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.16 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const rib = makeMesh(`pedestal_buttress_${i + 1}`, buttressGeo, matFrame);
        rib.position.set(Math.sin(ang) * (L.pedW * 0.44), pedBaseY + 0.01 * S, Math.cos(ang) * (L.pedD * 0.44));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.54 * S, 0.60 * S, 0.14 * S, 0.06 * S, 0.075 * S, 0.014 * S);
    const hatchMesh = markNamedPart(makeMesh('turret_front_hatch', hatchGeo, matFrame));
    mountOnBounds(hatchMesh, pedMesh, '+z', 0.018 * S, [0, -0.04 * S, 0], animGroup);

    const matHatchDecal = makeCanvasDecal('mat_turret_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        const stripeW = 48;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h * 0.78);
            ctx2d.lineTo(sx + stripeW, h * 0.78);
            ctx2d.lineTo(sx + stripeW - 44, h);
            ctx2d.lineTo(sx - 44, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h * 0.66);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.36, w - 80);
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('SENTRY-01', w * 0.5, h * 0.58, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('turret_hatch_stencil', hatchMesh, matHatchDecal, [0.39 * S, 0.44 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear power manifold & cooling fins (back_34 detail, strictly below yaw sweep)
    const rearPackGeo = makeRecessedPanel(0.64 * S, 0.56 * S, 0.18 * S, 0.06 * S, 0.07 * S, 0.015 * S, { face: '-z' });
    const rearPack = markNamedPart(makeMesh('turret_rear_manifold', rearPackGeo, matFrame));
    mountOnBounds(rearPack, pedMesh, '-z', 0.02 * S, [0, -0.06 * S, 0], animGroup);

    const finGeo = makeRoundedBox(0.48 * S, 0.042 * S, 0.10 * S, 0.01 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`rear_cooling_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, pedBaseY + 0.36 * S + f * 0.13 * S, -(L.pedD * 0.5 + 0.12 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cableGeo = makeTaperedTube([
            [sgn * 0.22 * S, L.plinthH - 0.02 * S, -(L.pedD * 0.5 + 0.22 * S)],
            [sgn * 0.22 * S, L.plinthH + 0.20 * S, -(L.pedD * 0.5 + 0.24 * S)],
            [sgn * 0.18 * S, L.plinthH + 0.32 * S, -(L.pedD * 0.5 + 0.12 * S)]
        ], 0.032 * S, 10, 8);
        animGroup.add(makeMesh(`rear_power_cable_${sgn > 0 ? 'l' : 'r'}`, cableGeo, matRubber));
        cableGeo.dispose();
    }

    // Hero asymmetric side junction box + circular pressure gauge (strictly below yaw sweep)
    const juncBox = markNamedPart(makeMesh('turret_side_junction', makeRoundedBox(0.24 * S, 0.44 * S, 0.34 * S, 0.03 * S, 2, 2.5), matFrame));
    mountOnBounds(juncBox, pedMesh, '+x', 0.025 * S, [0, -0.14 * S, 0.04 * S], animGroup);

    const gaugeCapGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.035 * S], [L.rGauge * 0.96, 0.045 * S], [0, 0.045 * S]], 14);
    gaugeCapGeo.rotateZ(-Math.PI * 0.5);
    const gaugeCap = makeMesh('turret_side_gauge_bezel', gaugeCapGeo, matBrass);
    mountOnBounds(gaugeCap, juncBox, '+x', 0.01 * S, [0, 0.06 * S, 0], animGroup);

    const matGaugeDecal = makeCanvasDecal('mat_turret_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('turret_side_gauge_face', gaugeCap, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Upper stepped pedestal collar
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.06, 0], [L.rCollar * 1.06, L.collarH * 0.48],
        [L.rCollar * 0.96, L.collarH * 0.56], [L.rCollar * 0.96, L.collarH], [0, L.collarH]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('turret_neck_collar', collarGeo, matFrame));
    collarMesh.position.set(0, pedBaseY + L.pedH - 0.025 * S, 0);
    animGroup.add(collarMesh);

    // ---- 3. Rotating Turret Yaw Assembly (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.87, 0.46), 0.11 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('turret_slew_gear', slewGearGeo, matSlewRing));
    slewGear.position.set(0, 0.055 * S, 0);
    turretYawPivot.add(slewGear);

    const headChassis = markNamedPart(makeMesh(
        'turret_head_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH * 0.74, L.headD, 0.075 * S, 2, 2.45, 0.90)),
        matArmor
    ));
    headChassis.position.set(0, 0.34 * S, -0.06 * S);
    turretYawPivot.add(headChassis);

    const headCarapace = markNamedPart(makeMesh(
        'turret_head_carapace',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.headH * 0.36, L.headD * 0.86, 0.065 * S, 2, 2.4, 0.84)),
        matArmor
    ));
    headCarapace.position.set(0, 0.64 * S, -0.10 * S);
    turretYawPivot.add(headCarapace);

    const matTopEmblem = makeCanvasDecal('mat_turret_top_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stencil;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.68);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.84, h * 0.68);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.80);
        ctx2d.lineTo(w * 0.5, h * 0.48);
        ctx2d.lineTo(w * 0.72, h * 0.80);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.15, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('turret_top_chevron', headCarapace, matTopEmblem, [0.46 * S, 0.46 * S], {
        face: '+y', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Rear ammo / counterweight bustle
    const rearBustle = markNamedPart(makeMesh(
        'turret_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.78, L.headH * 0.60, 0.36 * S, 0.05 * S, 2, 2.45)),
        matFrame
    ));
    rearBustle.position.set(0, 0.38 * S, -(L.headD * 0.5 + 0.18 * S));
    turretYawPivot.add(rearBustle);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.14 * S], [0.052 * S, 0.16 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const exh = makeMesh(`turret_rear_exhaust_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matSteel);
        exh.position.set(sgn * 0.22 * S, 0.36 * S, -(L.headD * 0.5 + 0.34 * S));
        turretYawPivot.add(exh);
    }
    exhaustGeo.dispose();

    // Twin trunnion cheek plates flanking barrel_pitch_pivot
    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.44 * S, 0.52 * S, 0.035 * S, 2, 2.45));
    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.055 * S], [0.08 * S, 0.075 * S], [0, 0.075 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matFrame);
        cheek.position.set(sgn * 0.38 * S, L.pitchLocalY, 0.36 * S);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.44 * S, L.pitchLocalY, L.pitchLocalZ);
        turretYawPivot.add(cap);
    }
    trunnionGeo.dispose();
    capGeo.dispose();

    // Top IFF status beacon (asymmetric left-rear of roof)
    const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.075 * S, 0.065 * S], [0, 0.065 * S]], 12), matFrame);
    beaconBase.position.set(0.24 * S, 0.74 * S, -0.32 * S);
    const beaconDome = markNamedPart(makeMesh('turret_status_beacon', makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, L.rBeacon * 0.62], [L.rBeacon * 0.62, L.rBeacon * 1.05], [0, L.rBeacon * 1.18]
    ], 12), matGlow, false));
    beaconDome.position.set(0.24 * S, 0.79 * S, -0.32 * S);
    turretYawPivot.add(beaconBase, beaconDome);

    // Right-side external ammo drum (always present for strong RTS silhouette)
    const ammoDrumGeo = makeLatheProfile([[0, -0.14 * S], [0.22 * S, -0.14 * S], [0.24 * S, -0.10 * S], [0.24 * S, 0.10 * S], [0.22 * S, 0.14 * S], [0, 0.14 * S]], 14);
    ammoDrumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = markNamedPart(makeMesh('turret_ammo_drum', ammoDrumGeo, matFrame));
    ammoDrum.position.set(-(L.headW * 0.5 + 0.10 * S), 0.34 * S, -0.04 * S);
    turretYawPivot.add(ammoDrum);
    const ammoRing = makeMesh('turret_ammo_drum_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.03 * S], [0, 0.03 * S]], 12), matBrass);
    ammoRing.rotation.z = Math.PI * 0.5;
    ammoRing.position.set(-(L.headW * 0.5 + 0.23 * S), 0.34 * S, -0.04 * S);
    turretYawPivot.add(ammoRing);

    // Optional asymmetric targeting sensor pod + comms whip antenna (mounted on turretYawPivot so zero sweep clip)
    if (hasSensorPodAndShield) {
        const podBody = markNamedPart(makeMesh(
            'turret_sensor_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.30 * S, 0.44 * S, 0.04 * S, 2, 2.45)),
            matFrame
        ));
        podBody.position.set(L.headW * 0.5 + 0.10 * S, 0.44 * S, 0.08 * S);
        turretYawPivot.add(podBody);

        const lensRimGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.055 * S], [0.075 * S, 0.065 * S], [0, 0.065 * S]], 14);
        lensRimGeo.rotateX(Math.PI * 0.5);
        const lensRim = makeMesh('sensor_optic_rim', lensRimGeo, matSteel);
        lensRim.position.set(L.headW * 0.5 + 0.10 * S, 0.46 * S, 0.28 * S);
        const lensGlass = makeMesh('sensor_optic_lens', makeLatheProfile([[0, 0], [0.074 * S, 0], [0.068 * S, 0.025 * S], [0, 0.035 * S]], 14), matOptic, false);
        lensGlass.rotation.x = Math.PI * 0.5;
        lensGlass.position.set(L.headW * 0.5 + 0.10 * S, 0.46 * S, 0.32 * S);
        const laserDot = makeMesh('sensor_laser_dot', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.022 * S], [0, 0.028 * S]], 10), matGlow, false);
        laserDot.rotation.x = Math.PI * 0.5;
        laserDot.position.set(L.headW * 0.5 + 0.10 * S, 0.34 * S, 0.295 * S);
        turretYawPivot.add(lensRim, lensGlass, laserDot);

        const antBase = makeMesh('turret_antenna_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.08 * S], [0, 0.08 * S]], 10), matBrass);
        antBase.position.set(-0.28 * S, 0.72 * S, -0.44 * S);
        const antWhip = makeMesh('turret_comms_antenna', makeTaperedTube([
            [-0.28 * S, 0.76 * S, -0.44 * S],
            [-0.30 * S, 1.12 * S, -0.50 * S],
            [-0.31 * S, 1.48 * S, -0.56 * S]
        ], [0.022 * S, 0.014 * S, 0.008 * S], 10, 8), matSteel);
        const antTip = makeMesh('turret_antenna_tip', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.032 * S], [0, 0.04 * S]], 8), matGlow, false);
        antTip.position.set(-0.31 * S, 1.47 * S, -0.56 * S);
        turretYawPivot.add(antBase, antWhip, antTip);
    }

    // ---- 4. Barrel Pitch & Recoil Assemblies ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 12] }
    }));

    const mantlet = markNamedPart(makeMesh(
        'turret_gun_mantlet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.44 * S, 0.045 * S, 2, 2.45)),
        matFrame
    ));
    mantlet.position.set(0, 0, 0.04 * S);
    barrelPitchPivot.add(mantlet);

    const topRail = makeMesh('turret_mantlet_rail', makeRoundedBox(0.18 * S, 0.06 * S, 0.38 * S, 0.015 * S, 1, 2.5), matSteel);
    topRail.position.set(0, 0.195 * S, 0.05 * S);
    barrelPitchPivot.add(topRail);

    const damperGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.28 * S], [0.036 * S, 0.30 * S], [0, 0.30 * S]], 10);
    damperGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const damper = makeMesh(`recoil_damper_${sgn > 0 ? 'l' : 'r'}`, damperGeo, matSteel);
        damper.position.set(sgn * 0.21 * S, -0.11 * S, 0.16 * S);
        barrelPitchPivot.add(damper);
    }
    damperGeo.dispose();

    if (hasSensorPodAndShield) {
        const shieldPts = [
            [-0.44 * S, -0.18 * S], [0.44 * S, -0.18 * S],
            [0.38 * S, 0.26 * S], [0.20 * S, 0.34 * S],
            [-0.20 * S, 0.34 * S], [-0.38 * S, 0.26 * S]
        ];
        const gunShield = markNamedPart(makeMesh(
            'turret_gun_shield',
            bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.065 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.03 * S })),
            matArmor
        ));
        gunShield.position.set(0, 0.04 * S, 0.26 * S);
        gunShield.rotation.x = -0.16;
        barrelPitchPivot.add(gunShield);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `shield_brace_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.24 * S, 0.08 * S, 0.14 * S],
                [sgn * 0.28 * S, 0.12 * S, 0.25 * S],
                0.024 * S, matFrame, { parent: barrelPitchPivot, embed: 0.02 * S }
            );
        }
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, 1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const buildBarrelMesh = (name, rB, len) => {
        const bGeo = makeLatheProfile([
            [0, -0.08 * S], [rB * 1.45, -0.08 * S], [rB * 1.45, len * 0.30],
            [rB * 1.18, len * 0.34], [rB * 1.05, len * 0.84],
            [rB * 1.38, len * 0.86], [rB * 1.38, len * 0.96],
            [rB * 1.15, len], [0, len]
        ], 12);
        bGeo.rotateX(Math.PI * 0.5);
        return makeMesh(name, bGeo, matSteel);
    };

    if (barrelConfig === 'twin_autocannon') {
        const coilGeo = makeLatheProfile([[0, 0], [L.rBarrel * 1.56, 0], [L.rBarrel * 1.56, 0.055 * S], [0, 0.055 * S]], 12);
        coilGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const bx = sgn * 0.155 * S;
            const barrel = markNamedPart(buildBarrelMesh(`turret_barrel_${sgn > 0 ? 'l' : 'r'}`, L.rBarrel, L.barrelLen));
            barrel.position.set(bx, 0.02 * S, 0);
            const coil = makeMesh(`barrel_thermal_ring_${sgn > 0 ? 'l' : 'r'}`, coilGeo, matGlow, false);
            coil.position.set(bx, 0.02 * S, L.barrelLen * 0.20);
            recoilPivot.add(barrel, coil);
        }
        coilGeo.dispose();
        const bridge = makeMesh('twin_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.14 * S, 0.025 * S, 2, 2.5)), matFrame);
        bridge.position.set(0, 0.02 * S, L.barrelLen * 0.46);
        recoilPivot.add(bridge);
    } else if (barrelConfig === 'heavy_single') {
        const barrel = markNamedPart(buildBarrelMesh('turret_heavy_barrel', L.rBarrel, L.barrelLen));
        barrel.position.set(0, 0.02 * S, 0);
        recoilPivot.add(barrel);

        const shroud = makeMesh('heavy_barrel_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, L.barrelLen * 0.52, 0.035 * S, 2, 2.45)), matArmor);
        shroud.position.set(0, 0.02 * S, L.barrelLen * 0.26);
        recoilPivot.add(shroud);

        const accelStrip = makeMesh('heavy_rail_glow', makeRoundedBox(0.05 * S, 0.03 * S, L.barrelLen * 0.46, 0.008 * S, 1, 2.6), matGlow, false);
        accelStrip.position.set(0, 0.145 * S, L.barrelLen * 0.26);
        recoilPivot.add(accelStrip);
    } else {
        const rCluster = 0.105 * S;
        for (let b = 0; b < 4; b++) {
            const ang = Math.PI * 0.25 + b * Math.PI * 0.5;
            const barrel = buildBarrelMesh(`turret_rotary_barrel_${b + 1}`, L.rBarrel, L.barrelLen);
            barrel.position.set(Math.cos(ang) * rCluster, 0.02 * S + Math.sin(ang) * rCluster, 0);
            recoilPivot.add(barrel);
        }
        const spindle = makeMesh('rotary_spindle_core', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, L.barrelLen * 0.88], [0, L.barrelLen * 0.88]], 10), matFrame);
        spindle.rotation.x = Math.PI * 0.5;
        spindle.position.set(0, 0.02 * S, 0);
        recoilPivot.add(spindle);

        const clampGeo = makeLatheProfile([[0, 0], [rCluster + L.rBarrel * 1.45, 0], [rCluster + L.rBarrel * 1.45, 0.08 * S], [0, 0.08 * S]], 16);
        clampGeo.rotateX(Math.PI * 0.5);
        for (const [ci, cz] of [[1, L.barrelLen * 0.34], [2, L.barrelLen * 0.76]]) {
            const disc = makeMesh(`rotary_barrel_clamp_${ci}`, clampGeo, matBrass);
            disc.position.set(0, 0.02 * S, cz);
            recoilPivot.add(disc);
        }
        clampGeo.dispose();

        const glowRing = makeMesh('rotary_cooling_ring', makeLatheProfile([[0, 0], [rCluster + L.rBarrel * 1.52, 0], [rCluster + L.rBarrel * 1.52, 0.045 * S], [0, 0.045 * S]], 16), matGlow, false);
        glowRing.rotation.x = Math.PI * 0.5;
        glowRing.position.set(0, 0.02 * S, L.barrelLen * 0.16);
        recoilPivot.add(glowRing);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0.02 * S, L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYawPivot, [0, 0.82 * S, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, pedMesh, collarMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([headChassis, headCarapace, rearBustle], { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'capsule', axis: 'z', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}