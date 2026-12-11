// Asset: arc_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Stylized vinyl_chibi Tesla Arc Defense Tower with 360-deg coil turret, pitching arc rail & asymmetric capacitor bank

export const meta = {
    id: 'arc_tower',
    name: 'Arc Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_mechanism', 'night_beacon', 'vfx_emitter'],
    sceneTags: ['tower_defense', 'arc_tower', 'tesla', 'turret', 'electric', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tesla_copper', options: ['tesla_copper', 'cyber_cobalt', 'obsidian_volt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.3 },
        coilRings: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSideCapacitor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tesla Copper Spire', values: { colorway: 'tesla_copper', accentColor: '', towerHeight: 4.8, coilRings: 3, hasSideCapacitor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Coil', values: { colorway: 'cyber_cobalt', accentColor: '', towerHeight: 4.0, coilRings: 2, hasSideCapacitor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged Volt Citadel', values: { colorway: 'obsidian_volt', accentColor: '', towerHeight: 5.8, coilRings: 4, hasSideCapacitor: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Surge Discharge', values: { colorway: 'tesla_copper', accentColor: '#00E5FF', towerHeight: 4.8, coilRings: 4, hasSideCapacitor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Cobalt Pylon', values: { colorway: 'cyber_cobalt', accentColor: '#FF3B6B', towerHeight: 5.2, coilRings: 3, hasSideCapacitor: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cannon_bastion_tower', 'frost_obelisk_tower', 'laser_prism_turret', 'power_relay_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tesla_copper', 'cyber_cobalt', 'obsidian_volt'], 'tesla_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.8, 4.8);
    const coilRings = clampInt(options.coilRings, 2, 4, 3);
    const hasSideCapacitor = options.hasSideCapacitor !== undefined ? Boolean(options.hasSideCapacitor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, coilRings, hasSideCapacitor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tesla_copper: { stone: '#68717E', armor: '#3A434F', copper: '#D48A42', ceramic: '#DCE4EC', glow: '#00E5FF', beacon: '#FF9E2C' },
        cyber_cobalt: { stone: '#586375', armor: '#2B3F5E', copper: '#B8C4D0', ceramic: '#E8EEF5', glow: '#38D6FF', beacon: '#FF3B6B' },
        obsidian_volt: { stone: '#454A54', armor: '#2B303A', copper: '#D4A24C', ceramic: '#CBD3DC', glow: '#FF3B6B', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tesla_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = towerHeight * S;
    const plinthH = 0.34 * S;
    const shaftH = Math.max(1.85 * S, totalH * 0.45);
    const yawPivotY = plinthH + shaftH - 0.04 * S;
    const spireH = Math.max(1.45 * S, totalH - yawPivotY - 0.52 * S);

    const L = strictLayout({
        S,
        totalH,
        plinthH,
        rPlinth: 1.72 * S,
        collarH: 0.16 * S,
        rCollar: 1.38 * S,
        shaftW: 1.46 * S,
        shaftH,
        shaftTaper: 0.86,
        yawPivotY,
        rDeck: 0.94 * S,
        deckH: 0.24 * S,
        spireH,
        rSpireBase: 0.34 * S,
        rSpireTop: 0.18 * S,
        rCoilBase: 0.56 * S,
        rOrb: 0.30 * S,
        coilRings,
        hasSideCapacitor
    });

    const matStone = makeMat('mat_arc_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_arc_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matArmorSpin = makeMat('mat_arc_armor_spin', 'metal_hardware', {
        color: pal.armor, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_arc_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopperSpin = makeMat('mat_arc_copper_spin', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCeramic = makeMat('mat_arc_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.44, metalness: 0.06, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_arc_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    const matBeacon = makeMat('mat_arc_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tesla_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arc_stone) matByName.mat_arc_stone.color.set(p.stone);
        if (matByName.mat_arc_armor) matByName.mat_arc_armor.color.set(p.armor);
        if (matByName.mat_arc_armor_spin) matByName.mat_arc_armor_spin.color.set(p.armor);
        if (matByName.mat_arc_copper) matByName.mat_arc_copper.color.set(p.copper);
        if (matByName.mat_arc_copper_spin) matByName.mat_arc_copper_spin.color.set(p.copper);
        if (matByName.mat_arc_ceramic) matByName.mat_arc_ceramic.color.set(p.ceramic);
        if (matByName.mat_arc_core_glow) {
            matByName.mat_arc_core_glow.color.set(g);
            setDayEmissive(matByName.mat_arc_core_glow, g, 0.65);
            setNightEmissive(matByName.mat_arc_core_glow, g, 1.85);
        }
        if (matByName.mat_arc_beacon) {
            matByName.mat_arc_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_arc_beacon, p.beacon, 0.28);
            setNightEmissive(matByName.mat_arc_beacon, p.beacon, 1.55);
        }
    });

    const makeOctPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * Math.PI * 0.25;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinth), L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('arc_oct_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rCollar), L.collarH, 0.032 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const collarMesh = markNamedPart(makeMesh('arc_plinth_collar', collarGeo, matArmor));
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const shaftBotY = L.plinthH + L.collarH - 0.04 * S;
    const shaftMesh = markNamedPart(makeMesh('arc_bastion_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.14 * S, 2, 2.45, L.shaftTaper)), matStone));
    shaftMesh.position.set(0, shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressPts = [
        [0, 0],
        [0.42 * S, 0],
        [0.36 * S, 0.22 * S],
        [0.10 * S, L.shaftH * 0.62],
        [0, L.shaftH * 0.62]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.24 * S, 0.024 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 1 }));
    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.015 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const dist = L.shaftW * 0.52;
        const bx = Math.cos(ang) * dist;
        const bz = Math.sin(ang) * dist;
        const rib = makeMesh(`arc_buttress_${i + 1}`, buttressGeo, matArmor);
        rib.position.set(bx, L.plinthH - 0.01 * S, bz);
        rib.rotation.y = -ang;
        animGroup.add(rib);

        const bolt = makeMesh(`arc_anchor_bolt_${i + 1}`, boltGeo, matCopper);
        bolt.position.set(Math.cos(ang) * (dist + 0.30 * S), L.plinthH + 0.02 * S, Math.sin(ang) * (dist + 0.30 * S));
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    const shaftBand = makeMesh('arc_shaft_band', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.94, 0.14 * S, L.shaftW * 0.94, 0.04 * S, 2, 2.5)), matArmor);
    shaftBand.position.set(0, shaftBotY + L.shaftH * 0.78, 0);
    animGroup.add(shaftBand);

    const frontHatch = markNamedPart(makeMesh('arc_front_hatch', makeRecessedPanel(0.68 * S, 0.92 * S, 0.20 * S, 0.08 * S, 0.11 * S, 0.02 * S), matArmor));
    frontHatch.position.set(0, shaftBotY + 0.58 * S, 0);
    mountOnBounds(frontHatch, shaftMesh, '+z', 0.015 * S, [0, 0, 0], animGroup);

    const matVoltSign = makeCanvasDecal('mat_arc_volt_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.56, h * 0.16);
        ctx2d.lineTo(w * 0.34, h * 0.52);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.42, h * 0.84);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.lineTo(w * 0.52, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-ARC', w * 0.5, h * 0.92, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('arc_hazard_plaque', frontHatch, matVoltSign, [0.46 * S, 0.66 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

    const backVent = markNamedPart(makeMesh('arc_back_vent', makeRecessedPanel(0.76 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.02 * S, { face: '-z' }), matArmor));
    backVent.position.set(0, shaftBotY + L.shaftH * 0.46, 0);
    mountOnBounds(backVent, shaftMesh, '-z', 0.015 * S, [0, 0, 0], animGroup);

    const louverGeo = makeRoundedBox(0.56 * S, 0.055 * S, 0.10 * S, 0.012 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const lv = makeMesh(`arc_back_louver_${v + 1}`, louverGeo, matCopper);
        lv.position.set(0, shaftBotY + L.shaftH * 0.46 - 0.24 * S + v * 0.16 * S, backVent.position.z - 0.03 * S);
        lv.rotation.x = 0.28;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const rearJunction = makeMesh('arc_rear_junction', makeRoundedBox(0.44 * S, 0.30 * S, 0.22 * S, 0.03 * S, 2, 2.5), matArmor);
    rearJunction.position.set(0, L.plinthH + 0.16 * S, -(L.shaftW * 0.5 + 0.08 * S));
    animGroup.add(rearJunction);

    if (hasSideCapacitor) {
        const capX = L.shaftW * 0.5 + 0.38 * S;
        const capBase = markNamedPart(makeMesh('arc_capacitor_base', makeRoundedBox(0.58 * S, 0.16 * S, 0.96 * S, 0.03 * S, 2, 2.5), matArmor));
        capBase.position.set(capX, L.plinthH + 0.07 * S, 0);
        animGroup.add(capBase);

        const cellH = Math.min(1.12 * S, L.shaftH * 0.52);
        const cellGeo = makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.19 * S, 0.08 * S], [0.16 * S, 0.10 * S],
            [0.16 * S, cellH - 0.14 * S], [0.20 * S, cellH - 0.12 * S], [0.20 * S, cellH - 0.06 * S],
            [0.14 * S, cellH - 0.04 * S], [0.14 * S, cellH], [0, cellH]
        ], 14);
        const capTipGeo = new THREE.SphereGeometry(0.085 * S, 10, 8);
        for (const [ci, dz] of [[-0.24 * S], [0.24 * S]].map((v, idx) => [idx + 1, v[0]])) {
            const cell = makeMesh(`arc_cap_cell_${ci}`, cellGeo, matCeramic);
            cell.position.set(capX, L.plinthH + 0.13 * S, dz);
            animGroup.add(cell);

            const capDome = makeMesh(`arc_cap_dome_${ci}`, capTipGeo, matCopper);
            capDome.position.set(capX, L.plinthH + 0.13 * S + cellH + 0.04 * S, dz);
            animGroup.add(capDome);
        }
        cellGeo.dispose();
        capTipGeo.dispose();

        const conduitGeo = makeTaperedTube([
            [capX, L.plinthH + 0.13 * S + cellH + 0.02 * S, -0.24 * S],
            [capX, L.plinthH + 0.13 * S + cellH + 0.20 * S, 0],
            [L.shaftW * 0.44, L.plinthH + 0.13 * S + cellH + 0.14 * S, 0]
        ], 0.048 * S, 12, 8);
        animGroup.add(makeMesh('arc_cap_conduit', conduitGeo, matCopper));
        conduitGeo.dispose();

        const gaugeHousing = makeMesh('arc_cap_gauge_box', makeRoundedBox(0.24 * S, 0.24 * S, 0.14 * S, 0.025 * S, 2, 2.5), matArmor);
        gaugeHousing.position.set(capX, L.plinthH + 0.56 * S, 0.46 * S);
        animGroup.add(gaugeHousing);

        const matDial = makeCanvasDecal('mat_arc_volt_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
        mountSurfaceDecal('arc_cap_gauge_dial', gaugeHousing, matDial, [0.18 * S, 0.18 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

        const capBeacon = makeMesh('arc_cap_beacon', new THREE.SphereGeometry(0.06 * S, 10, 8), matBeacon, false);
        capBeacon.position.set(capX, L.plinthH + 0.72 * S, 0.46 * S);
        animGroup.add(capBeacon);
    }

    const slewRingGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rDeck * 0.88, -0.06 * S], [L.rDeck * 0.94, 0],
        [L.rDeck * 0.94, 0.12 * S], [L.rDeck * 0.82, 0.16 * S], [0, 0.16 * S]
    ], 18);
    const slewRing = markNamedPart(makeMesh('arc_slew_ring', slewRingGeo, matArmor));
    slewRing.position.set(0, L.yawPivotY - 0.10 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck * 0.90, 0], [L.rDeck, 0.06 * S],
        [L.rDeck, L.deckH - 0.05 * S], [L.rDeck * 0.86, L.deckH], [0, L.deckH]
    ], 18);
    turretYaw.add(markNamedPart(makeMesh('arc_turret_deck', deckGeo, matArmorSpin)));
    deckGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, L.deckH - 0.04 * S],
        [L.rSpireBase, L.deckH - 0.04 * S],
        [L.rSpireBase * 0.92, L.deckH + L.spireH * 0.16],
        [L.rSpireTop * 1.15, L.deckH + L.spireH * 0.72],
        [L.rSpireTop, L.deckH + L.spireH],
        [0, L.deckH + L.spireH]
    ], 16);
    turretYaw.add(markNamedPart(makeMesh('arc_central_spire', spireGeo, matArmorSpin)));
    spireGeo.dispose();

    const coilStartY = L.deckH + L.spireH * 0.18;
    const coilEndY = L.deckH + L.spireH * 0.84;
    for (let c = 0; c < coilRings; c++) {
        const t = coilRings === 1 ? 0.5 : c / (coilRings - 1);
        const cy = coilStartY + t * (coilEndY - coilStartY);
        const rOuter = L.rCoilBase * (1.0 - t * 0.28);
        const coilGeo = new THREE.TorusGeometry(rOuter, 0.072 * S, 10, 20);
        coilGeo.rotateX(Math.PI * 0.5);
        const coilMesh = makeMesh(`arc_coil_ring_${c + 1}`, coilGeo, matCopperSpin);
        coilMesh.position.set(0, cy, 0);
        turretYaw.add(coilMesh);
        coilGeo.dispose();

        const discGeo = makeLatheProfile([
            [0, -0.025 * S], [rOuter * 0.78, -0.025 * S], [rOuter * 0.82, 0],
            [rOuter * 0.78, 0.025 * S], [0, 0.025 * S]
        ], 14);
        const disc = makeMesh(`arc_insulator_disc_${c + 1}`, discGeo, matCeramic);
        disc.position.set(0, cy - 0.08 * S, 0);
        turretYaw.add(disc);
        discGeo.dispose();
    }

    const pylonTipGeo = new THREE.SphereGeometry(0.08 * S, 10, 8);
    const pylonCollarGeo = makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 10);
    for (let p = 0; p < 3; p++) {
        const a = Math.PI + p * (Math.PI * 2 / 3);
        const basePt = [Math.cos(a) * L.rDeck * 0.72, L.deckH - 0.02 * S, Math.sin(a) * L.rDeck * 0.72];
        const midPt = [Math.cos(a) * (L.rDeck * 0.94), L.deckH + L.spireH * 0.52, Math.sin(a) * (L.rDeck * 0.94)];
        const tipPt = [Math.cos(a) * (L.rDeck * 0.66), L.deckH + L.spireH * 0.92, Math.sin(a) * (L.rDeck * 0.66)];
        makeStrutBetween(`arc_pylon_lower_${p + 1}`, basePt, midPt, [0.075 * S, 0.06 * S], matArmorSpin, { parent: turretYaw, embed: 0.03 * S });
        makeStrutBetween(`arc_pylon_upper_${p + 1}`, midPt, tipPt, [0.055 * S, 0.038 * S], matCopperSpin, { parent: turretYaw, embed: 0.025 * S });

        const collar = makeMesh(`arc_pylon_collar_${p + 1}`, pylonCollarGeo, matCeramic);
        collar.position.set(midPt[0], midPt[1], midPt[2]);
        turretYaw.add(collar);

        const tip = makeMesh(`arc_pylon_tip_${p + 1}`, pylonTipGeo, matCopperSpin);
        tip.position.set(tipPt[0], tipPt[1], tipPt[2]);
        turretYaw.add(tip);
    }
    pylonTipGeo.dispose();
    pylonCollarGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYaw, [0, L.deckH + L.spireH * 0.52, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vaneGeo = makeRoundedBox(0.10 * S, 0.34 * S, 0.24 * S, 0.025 * S, 2, 2.5);
    const orbitRingGeo = new THREE.TorusGeometry(L.rCoilBase * 1.18, 0.028 * S, 8, 24);
    orbitRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(makeMesh('arc_stabilizer_ring', orbitRingGeo, matCopperSpin));
    orbitRingGeo.dispose();
    for (let k = 0; k < 3; k++) {
        const a = k * (Math.PI * 2 / 3);
        const vane = makeMesh(`arc_stabilizer_vane_${k + 1}`, vaneGeo, matArmorSpin);
        vane.position.set(Math.cos(a) * L.rCoilBase * 1.18, 0, Math.sin(a) * L.rCoilBase * 1.18);
        vane.rotation.y = -a;
        ringOuterPivot.add(vane);
    }
    vaneGeo.dispose();

    const crownSeatY = L.deckH + L.spireH;
    const crownCupGeo = makeLatheProfile([
        [0, -0.04 * S], [0.26 * S, -0.04 * S], [0.34 * S, 0.10 * S],
        [0.28 * S, 0.14 * S], [0.16 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const crownCup = markNamedPart(makeMesh('arc_crown_cradle', crownCupGeo, matCopperSpin));
    crownCup.position.set(0, crownSeatY, 0);
    turretYaw.add(crownCup);
    crownCupGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', turretYaw, [0, crownSeatY + L.rOrb + 0.14 * S, 0], {
        role: 'float_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 1.15 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreOrb = markNamedPart(makeMesh('arc_plasma_orb', new THREE.SphereGeometry(L.rOrb, 16, 12), matGlow, false));
    coreOrb.userData.allowFloat = true;
    corePivot.add(coreOrb);

    const orbBandGeo = new THREE.TorusGeometry(L.rOrb * 1.18, 0.026 * S, 8, 20);
    const orbBand1 = makeMesh('arc_orb_cage_1', orbBandGeo, matCopperSpin);
    orbBand1.rotation.x = Math.PI * 0.25;
    orbBand1.userData.allowFloat = true;
    const orbBand2 = makeMesh('arc_orb_cage_2', orbBandGeo, matCopperSpin);
    orbBand2.rotation.x = -Math.PI * 0.25;
    orbBand2.rotation.y = Math.PI * 0.5;
    orbBand2.userData.allowFloat = true;
    corePivot.add(orbBand1, orbBand2);
    orbBandGeo.dispose();

    for (let b = 0; b < 3; b++) {
        const a = Math.PI + b * (Math.PI * 2 / 3);
        const boltStart = [Math.cos(a) * L.rOrb * 0.82, -0.06 * S, Math.sin(a) * L.rOrb * 0.82];
        const boltEnd = [Math.cos(a) * (L.rDeck * 0.62), -(L.rOrb + 0.18 * S), Math.sin(a) * (L.rDeck * 0.62)];
        const boltGeoArc = makeLightningBoltGeo(boltStart, boltEnd, { segments: 7, jaggedness: 0.09 * S, radius: 0.018 * S, branches: 0, seed: 41 + b * 17 });
        const arcMesh = makeMesh(`arc_discharge_bolt_${b + 1}`, boltGeoArc, matGlow, false);
        arcMesh.userData.allowFloat = true;
        corePivot.add(arcMesh);
        boltGeoArc.dispose();
    }

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.30 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`arc_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmorSpin);
        cheek.position.set(sgn * 0.24 * S, L.deckH + 0.14 * S, L.rDeck * 0.72);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.deckH + 0.20 * S, L.rDeck * 0.74], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 12] }
    }));

    const emitterHousing = markNamedPart(makeMesh('arc_emitter_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.26 * S, 0.44 * S, 0.04 * S, 2, 2.5)), matArmor));
    emitterHousing.position.set(0, 0, 0.16 * S);
    barrelPitch.add(emitterHousing);

    const railGeo = makeRoundedBox(0.065 * S, 0.08 * S, 0.68 * S, 0.018 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`arc_focus_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matCopper);
        rail.position.set(sgn * 0.12 * S, 0, 0.56 * S);
        barrelPitch.add(rail);
    }
    railGeo.dispose();

    const muzzleRingGeo = new THREE.TorusGeometry(0.13 * S, 0.022 * S, 8, 16);
    const muzzleRing = makeMesh('arc_muzzle_ring', muzzleRingGeo, matCeramic);
    muzzleRing.position.set(0, 0, 0.62 * S);
    barrelPitch.add(muzzleRing);
    muzzleRingGeo.dispose();

    const emitterNode = makeMesh('arc_muzzle_node', new THREE.SphereGeometry(0.065 * S, 10, 8), matGlow, false);
    emitterNode.position.set(0, 0, 0.86 * S);
    barrelPitch.add(emitterNode);

    addSocket('turret_muzzle', barrelPitch, [0, 0, 0.94 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYaw, [0, crownSeatY + L.rOrb * 2 + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, collarMesh, shaftMesh], { name: 'col_arc_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYaw, { name: 'col_arc_tower_turret', type: 'capsule', parentNode: turretYaw, layer: 'mechanism' });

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