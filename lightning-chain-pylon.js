// Asset: lightning_chain_pylon | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Role: Rotary Tesla chain-lightning defense pylon with tiered induction coils, counter-rotating gyro ring, and plasma emitter core.
// Rig: rotary_mechanism (anim_root -> turret_yaw_pivot -> ring_outer_pivot & core_pivot), bottom-center pivot, +Z front.

export const meta = {
    id: 'lightning_chain_pylon',
    name: 'Lightning Chain Pylon',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_coil', 'arc_emitter', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower_defense', 'pylon', 'tesla', 'lightning', 'turret', 'electric', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tesla_cobalt', options: ['tesla_cobalt', 'copper_citadel', 'obsidian_storm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.6, step: 0.2 },
        coilTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasArcSpireGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tesla Cobalt Pylon', values: { colorway: 'tesla_cobalt', accentColor: '', pylonHeight: 4.4, coilTiers: 3, hasArcSpireGuards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Relay Coil', values: { colorway: 'tesla_cobalt', accentColor: '', pylonHeight: 3.4, coilTiers: 2, hasArcSpireGuards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Storm Citadel', values: { colorway: 'copper_citadel', accentColor: '', pylonHeight: 5.6, coilTiers: 5, hasArcSpireGuards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Storm Core', values: { colorway: 'obsidian_storm', accentColor: '#00E5FF', pylonHeight: 4.4, coilTiers: 4, hasArcSpireGuards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Copper Spire', values: { colorway: 'copper_citadel', accentColor: '#FFB830', pylonHeight: 4.8, coilTiers: 3, hasArcSpireGuards: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arc_capacitor_node', 'frost_obelisk_tower', 'laser_prism_turret', 'defense_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal, mountOnBounds,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tesla_cobalt', 'copper_citadel', 'obsidian_storm'], 'tesla_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonHeight = clamp(options.pylonHeight, 3.4, 5.6, 4.4);
    const coilTiers = clampInt(options.coilTiers, 2, 5, 3);
    const hasArcSpireGuards = options.hasArcSpireGuards !== undefined ? Boolean(options.hasArcSpireGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonHeight, coilTiers, hasArcSpireGuards, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tesla_cobalt: { body: '#2F5FA8', trim: '#39424E', copper: '#D4944A', stone: '#6E7682', ceramic: '#E8EEF4', glow: '#00E5FF' },
        copper_citadel: { body: '#7C4832', trim: '#3D3735', copper: '#E0A44B', stone: '#79746C', ceramic: '#F2E9DA', glow: '#FFB830' },
        obsidian_storm: { body: '#363E4D', trim: '#252A34', copper: '#B8C4D0', stone: '#575E6B', ceramic: '#D6E2EC', glow: '#66F0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tesla_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = pylonHeight * S;
    const plinthH = 0.34 * S;
    const collarH = 0.14 * S;
    const baseH = Math.max(0.85 * S, totalH * 0.25);
    const yawY = plinthH + collarH + baseH - 0.04 * S;
    const mastH = Math.max(1.35 * S, totalH - yawY - 0.82 * S);
    const coreY = mastH + 0.36 * S;
    const ringY = mastH * 0.64;

    const L = strictLayout({
        S, totalH, plinthH, collarH, baseH, yawY, mastH, coreY, ringY,
        coilTiers, hasArcSpireGuards,
        rPlinth: 1.38 * S, rCollar: 1.12 * S,
        baseW: 1.24 * S, baseD: 1.24 * S,
        rTurntable: 0.72 * S, rMastBase: 0.34 * S, rMastTop: 0.22 * S,
        rCoilBase: 0.64 * S, rCoilTop: 0.44 * S,
        rRing: 0.84 * S, rCore: 0.24 * S, rGlass: 0.34 * S
    });

    const matStone = makeMat('mat_pylon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBody = makeMat('mat_pylon_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pylon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.78
    });
    const matCopper = makeMat('mat_pylon_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_pylon_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.18, metalness: 0.04
    });
    const matGlass = makeMat('mat_pylon_glass', 'glass_clear', {
        color: '#9BE4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matArcGlow = makeMat('mat_pylon_arc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matArcGlow, { pulseHz: 1.6, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tesla_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pylon_stone) matByName.mat_pylon_stone.color.set(p.stone);
        if (matByName.mat_pylon_body) matByName.mat_pylon_body.color.set(p.body);
        if (matByName.mat_pylon_trim) matByName.mat_pylon_trim.color.set(p.trim);
        if (matByName.mat_pylon_copper) matByName.mat_pylon_copper.color.set(p.copper);
        if (matByName.mat_pylon_ceramic) matByName.mat_pylon_ceramic.color.set(p.ceramic);
        if (matByName.mat_pylon_arc_glow) {
            matByName.mat_pylon_arc_glow.color.set(g);
            setDayEmissive(matByName.mat_pylon_arc_glow, g, 0.36);
            setNightEmissive(matByName.mat_pylon_arc_glow, g, 1.65);
        }
    });

    // 1. Stepped Octagonal Foundation Plinth & Static Lower Pedestal
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.10 * S, L.plinthH], [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('pylon_plinth_base', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rCollar, L.plinthH - 0.02 * S],
        [L.rCollar, L.plinthH + L.collarH * 0.75], [L.rCollar - 0.08 * S, L.plinthH + L.collarH],
        [0, L.plinthH + L.collarH]
    ], 8));
    const collarMesh = markNamedPart(makeMesh('pylon_armor_collar', collarGeo, matTrim));
    collarMesh.rotation.y = Math.PI / 8;
    animGroup.add(collarMesh);

    const baseStartY = L.plinthH + L.collarH - 0.02 * S;
    const baseTower = markNamedPart(makeMesh(
        'pylon_lower_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.12 * S, 2, 2.45, 0.86)),
        matBody
    ));
    baseTower.position.set(0, baseStartY + L.baseH * 0.5, 0);
    animGroup.add(baseTower);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.baseH * 0.78, 0.36 * S, 0.04 * S, 2, 2.5, 0.72));
    const boltGeo = new THREE.CylinderGeometry(0.036 * S, 0.042 * S, 0.07 * S, 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.baseW * 0.56);
        const bz = Math.sin(ang) * (L.baseD * 0.56);
        const bt = makeMesh(`pylon_buttress_${i + 1}`, buttressGeo, matTrim);
        bt.position.set(bx, baseStartY + L.baseH * 0.38, bz);
        bt.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(bt);

        const bolt = makeMesh(`pylon_anchor_bolt_${i + 1}`, boltGeo, matCopper);
        bolt.position.set(Math.cos(ang) * (L.rCollar - 0.14 * S), L.plinthH + L.collarH + 0.02 * S, Math.sin(ang) * (L.rCollar - 0.14 * S));
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // Front Recessed Control Hatch + 512px Lightning Crest Decal (strictly proud of tapered wall)
    const frontHatch = markNamedPart(makeMesh(
        'pylon_front_hatch',
        makeRecessedPanel(0.56 * S, 0.58 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.018 * S),
        matTrim
    ));
    mountOnBounds(frontHatch, baseTower, '+z', 0.02 * S, [0, -0.02 * S, 0], animGroup);

    const badgeMat = makeCanvasDecal('mat_pylon_voltage_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1E2530', primaryColor: pal.copper, accentColor: glowHex });
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.54, h * 0.18);
        ctx2d.lineTo(w * 0.34, h * 0.52);
        ctx2d.lineTo(w * 0.49, h * 0.52);
        ctx2d.lineTo(w * 0.43, h * 0.82);
        ctx2d.lineTo(w * 0.67, h * 0.45);
        ctx2d.lineTo(w * 0.51, h * 0.45);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F5F8FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-ARC', w * 0.5, h * 0.93, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('pylon_front_emblem', frontHatch, badgeMat, [0.38 * S, 0.40 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.082 * S, parent: animGroup
    });

    // Rear (-Z) Heat-Sink Louver Panel & Status Beacon for Back-3/4 Polish
    const rearPanel = markNamedPart(makeMesh(
        'pylon_rear_louver_panel',
        makeRecessedPanel(0.58 * S, 0.54 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.016 * S, { face: '-z' }),
        matTrim
    ));
    mountOnBounds(rearPanel, baseTower, '-z', 0.02 * S, [0, 0, 0], animGroup);

    const finGeo = makeRoundedBox(0.38 * S, 0.045 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`pylon_rear_fin_${f + 1}`, finGeo, matCopper);
        fin.position.set(0, baseStartY + L.baseH * 0.34 + f * 0.14 * S, -(L.baseD * 0.5 + 0.04 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Hero Asymmetric Auxiliary Transformer & Braided Conduit (strictly below yawY - 0.15*S)
    const txX = -0.86 * S, txZ = -0.32 * S, txH = 0.54 * S;
    const txBox = markNamedPart(makeMesh(
        'pylon_aux_transformer',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, txH, 0.46 * S, 0.04 * S, 2, 2.5)),
        matTrim
    ));
    txBox.position.set(txX, L.plinthH + txH * 0.5 - 0.02 * S, txZ);
    animGroup.add(txBox);

    const bushGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.05 * S], [0.036 * S, 0.08 * S],
        [0.055 * S, 0.11 * S], [0.036 * S, 0.14 * S], [0.022 * S, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(12, 8));
    for (const [bi, dz] of [-0.11 * S, 0.11 * S].entries()) {
        const bush = makeMesh(`pylon_tx_bushing_${bi + 1}`, bushGeo, matCeramic);
        bush.position.set(txX, L.plinthH + txH - 0.04 * S, txZ + dz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const conduitPts = [
        [txX + 0.14 * S, L.plinthH + txH * 0.65, txZ],
        [txX + 0.28 * S, L.plinthH + txH * 0.92, txZ + 0.06 * S],
        [-L.baseW * 0.44, baseStartY + L.baseH * 0.52, txZ * 0.45]
    ];
    const conduit = makeMesh('pylon_power_conduit', makeTaperedTube(conduitPts, 0.042 * S, lodSeg(14, 10), 8), matCopper);
    animGroup.add(conduit);

    // 2. Rotary Upper Coil Assembly (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    }));

    const slewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.04 * S], [L.rTurntable, -0.04 * S], [L.rTurntable, 0.14 * S],
        [L.rTurntable - 0.09 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(20, 14)));
    const slewMesh = markNamedPart(makeMesh('pylon_slew_turntable', slewGeo, matTrim));
    turretYawPivot.add(slewMesh);

    const slewBoltGeo = new THREE.CylinderGeometry(0.026 * S, 0.03 * S, 0.05 * S, 6);
    for (let b = 0; b < 8; b++) {
        const a = (b / 8) * Math.PI * 2;
        const sb = makeMesh(`pylon_slew_bolt_${b + 1}`, slewBoltGeo, matCopper);
        sb.position.set(Math.cos(a) * (L.rTurntable - 0.09 * S), 0.21 * S, Math.sin(a) * (L.rTurntable - 0.09 * S));
        turretYawPivot.add(sb);
    }
    slewBoltGeo.dispose();

    // Central Insulated Tesla Mast (Ribbed Ceramic & Armor Core)
    const mastProfile = [[0, 0.12 * S], [L.rMastBase, 0.12 * S]];
    const ribSteps = L.coilTiers * 2 + 2;
    for (let r = 0; r <= ribSteps; r++) {
        const u = r / ribSteps;
        const y = 0.20 * S + u * (L.mastH - 0.20 * S);
        const rBaseAtU = L.rMastBase + (L.rMastTop - L.rMastBase) * u;
        const flare = (r % 2 === 1) ? 0.055 * S : -0.015 * S;
        mastProfile.push([Math.max(0.09 * S, rBaseAtU + flare), y]);
    }
    mastProfile.push([L.rMastTop + 0.06 * S, L.mastH + 0.04 * S], [0, L.mastH + 0.04 * S]);
    const mastMesh = markNamedPart(makeMesh('pylon_insulated_mast', makeLatheProfile(mastProfile, lodSeg(18, 12)), matCeramic));
    turretYawPivot.add(mastMesh);

    // Tiered Copper Induction Coils (Structure Knob: coilTiers 2..5)
    const nodeGeo = new THREE.SphereGeometry(0.055 * S, 10, 8);
    for (let t = 0; t < L.coilTiers; t++) {
        const frac = L.coilTiers > 1 ? t / (L.coilTiers - 1) : 0.5;
        const cy = 0.44 * S + frac * (L.mastH - 0.66 * S);
        const rCoil = L.rCoilBase + (L.rCoilTop - L.rCoilBase) * frac;
        const rTube = (0.068 - 0.01 * frac) * S;

        const coilRing = markNamedPart(makeMesh(
            `pylon_coil_ring_${t + 1}`,
            new THREE.TorusGeometry(rCoil, rTube, lodSeg(10, 8), lodSeg(24, 16)),
            matCopper
        ));
        coilRing.position.set(0, cy, 0);
        coilRing.rotation.x = Math.PI * 0.5;
        turretYawPivot.add(coilRing);

        const rMastAtY = L.rMastBase + (L.rMastTop - L.rMastBase) * ((cy - 0.20 * S) / Math.max(0.1, L.mastH - 0.20 * S));
        for (let s = 0; s < 3; s++) {
            const ang = (s / 3) * Math.PI * 2 + (t % 2) * (Math.PI / 3);
            const dx = Math.cos(ang), dz = Math.sin(ang);
            makeStrutBetween(
                `pylon_coil_${t + 1}_strut_${s + 1}`,
                [dx * (rMastAtY - 0.02 * S), cy, dz * (rMastAtY - 0.02 * S)],
                [dx * (rCoil - rTube * 0.4), cy, dz * (rCoil - rTube * 0.4)],
                0.028 * S, matTrim, { parent: turretYawPivot, embed: 0.025 * S }
            );
            const node = makeMesh(`pylon_coil_${t + 1}_node_${s + 1}`, nodeGeo, matCopper);
            node.position.set(dx * (rCoil + rTube * 0.72), cy, dz * (rCoil + rTube * 0.72));
            turretYawPivot.add(node);
        }
    }
    nodeGeo.dispose();

    // Conditional Outer Arc Spire Guards (Structure Knob: hasArcSpireGuards)
    if (L.hasArcSpireGuards) {
        const guardH = L.mastH * 0.86;
        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, guardH, 0.22 * S, 0.03 * S, 2, 2.5, 0.76));
        const capGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0], [0.065 * S, 0.14 * S], [0.028 * S, 0.28 * S], [0, 0.30 * S]
        ], lodSeg(10, 8));
        for (let g = 0; g < 3; g++) {
            const ang = Math.PI + g * ((Math.PI * 2) / 3);
            const gx = Math.cos(ang) * (L.rTurntable + 0.14 * S);
            const gz = Math.sin(ang) * (L.rTurntable + 0.14 * S);

            const guard = markNamedPart(makeMesh(`pylon_arc_guard_${g + 1}`, guardGeo, matBody));
            guard.position.set(gx, 0.16 * S + guardH * 0.5, gz);
            guard.rotation.y = -ang + Math.PI * 0.5;
            turretYawPivot.add(guard);

            makeStrutBetween(
                `pylon_guard_arm_${g + 1}`,
                [Math.cos(ang) * (L.rTurntable * 0.65), 0.12 * S, Math.sin(ang) * (L.rTurntable * 0.65)],
                [gx, 0.26 * S, gz],
                0.055 * S, matTrim, { parent: turretYawPivot, embed: 0.03 * S }
            );

            const tip = makeMesh(`pylon_guard_rod_${g + 1}`, capGeo, matCopper);
            tip.position.set(gx, 0.14 * S + guardH, gz);
            turretYawPivot.add(tip);
        }
        guardGeo.dispose();
        capGeo.dispose();
    }

    // 3. Counter-Rotating Stabilizer Gyro Ring (ring_outer_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.ringY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -22, spinAxis: 'y' }
    }));

    const gyroRing = markNamedPart(makeMesh(
        'pylon_gyro_ring',
        new THREE.TorusGeometry(L.rRing, 0.042 * S, 8, lodSeg(28, 18)),
        matTrim
    ));
    gyroRing.rotation.x = Math.PI * 0.5;
    ringOuterPivot.add(gyroRing);

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.07 * S, 0.02 * S, 1, 2.5));
    const pipGeo = new THREE.SphereGeometry(0.034 * S, 8, 6);
    for (let v = 0; v < 4; v++) {
        const va = (v / 4) * Math.PI * 2;
        const vx = Math.cos(va) * L.rRing, vz = Math.sin(va) * L.rRing;
        const vane = makeMesh(`pylon_gyro_vane_${v + 1}`, vaneGeo, matCopper);
        vane.position.set(vx, 0, vz);
        vane.rotation.y = -va;
        ringOuterPivot.add(vane);

        const pip = makeMesh(`pylon_gyro_pip_${v + 1}`, pipGeo, matArcGlow, false);
        pip.position.set(Math.cos(va) * (L.rRing + 0.065 * S), 0, Math.sin(va) * (L.rRing + 0.065 * S));
        ringOuterPivot.add(pip);

        makeStrutBetween(
            `pylon_gyro_spoke_${v + 1}`,
            [Math.cos(va) * (L.rMastTop * 0.8), 0, Math.sin(va) * (L.rMastTop * 0.8)],
            [Math.cos(va) * (L.rRing - 0.02 * S), 0, Math.sin(va) * (L.rRing - 0.02 * S)],
            0.02 * S, matTrim, { parent: ringOuterPivot, embed: 0.02 * S }
        );
    }
    vaneGeo.dispose();
    pipGeo.dispose();

    // 4. Plasma Core Emitter & Crown Prongs (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 1.2 }
    }));

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const coreMesh = markNamedPart(makeMesh('pylon_plasma_core', coreGeo, matArcGlow, false));
    corePivot.add(coreMesh);

    const glassDome = markNamedPart(makeMesh(
        'pylon_containment_orb',
        new THREE.SphereGeometry(L.rGlass, lodSeg(20, 14), lodSeg(14, 10)),
        matGlass, false
    ));
    corePivot.add(glassDome);

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.38 * S], [L.rMastTop + 0.06 * S, -0.38 * S],
        [L.rMastTop + 0.11 * S, -0.26 * S], [L.rGlass * 0.62, -0.20 * S], [0, -0.20 * S]
    ], lodSeg(16, 12)));
    const cradleMesh = makeMesh('pylon_crown_cradle', cradleGeo, matTrim);
    corePivot.add(cradleMesh);

    for (let p = 0; p < 3; p++) {
        const pa = (p / 3) * Math.PI * 2 + Math.PI / 6;
        const dx = Math.cos(pa), dz = Math.sin(pa);
        const prongPts = [
            [dx * (L.rMastTop + 0.04 * S), -0.32 * S, dz * (L.rMastTop + 0.04 * S)],
            [dx * (L.rGlass + 0.12 * S), -0.06 * S, dz * (L.rGlass + 0.12 * S)],
            [dx * (L.rGlass + 0.07 * S), 0.24 * S, dz * (L.rGlass + 0.07 * S)],
            [dx * (L.rCore * 0.72), 0.44 * S, dz * (L.rCore * 0.72)]
        ];
        const prong = makeMesh(`pylon_crown_prong_${p + 1}`, makeTaperedTube(prongPts, [0.048 * S, 0.038 * S, 0.028 * S, 0.016 * S], 12, 8), matCopper);
        corePivot.add(prong);

        const bolt = makeMesh(
            `pylon_arc_filament_${p + 1}`,
            makeLightningBoltGeo(
                [dx * (L.rGlass + 0.06 * S), 0.22 * S, dz * (L.rGlass + 0.06 * S)],
                [dx * (L.rCore * 0.55), 0.04 * S, dz * (L.rCore * 0.55)],
                { segments: 6, jaggedness: 0.06 * S, radius: 0.016 * S, branches: 0, seed: 101 + p * 37 }
            ),
            matArcGlow, false
        );
        bolt.userData.allowFloat = true;
        corePivot.add(bolt);
    }

    const finialGeo = makeLatheProfile([
        [0, L.rGlass - 0.04 * S], [0.07 * S, L.rGlass - 0.04 * S],
        [0.045 * S, L.rGlass + 0.10 * S], [0.015 * S, L.rGlass + 0.34 * S], [0, L.rGlass + 0.38 * S]
    ], lodSeg(12, 8));
    const finialMesh = markNamedPart(makeMesh('pylon_apex_finial', finialGeo, matCopper));
    corePivot.add(finialMesh);

    // 5. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', corePivot, [0, L.rGlass + 0.38 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', corePivot, [0, L.rGlass + 0.38 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('port_a', animGroup, [txX - 0.21 * S, L.plinthH + txH * 0.5, txZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, collarMesh, baseTower, txBox], { name: 'col_pylon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_pylon_spire', type: 'capsule', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(corePivot, { name: 'col_pylon_crown', type: 'sphere', parentNode: corePivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}