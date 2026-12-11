// Asset: shocking_tesla_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Vinyl Chibi Tower Defense Hero

export const meta = {
    id: 'shocking_tesla_tower',
    name: 'Shocking Tesla Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'electric_arc', 'night_beacon'],
    sceneTags: ['tesla', 'tower', 'turret', 'defense', 'electric', 'lightning', 'coil', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tesla_copper', options: ['tesla_copper', 'storm_steel', 'arcane_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasArcPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tesla Copper Spire', values: { colorway: 'tesla_copper', accentColor: '', coilTiers: 3, hasArcPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Coil Relay', values: { colorway: 'storm_steel', accentColor: '', coilTiers: 2, hasArcPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged 4-Coil Spire', values: { colorway: 'arcane_brass', accentColor: '', coilTiers: 4, hasArcPylons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Storm Overdrive', values: { colorway: 'tesla_copper', accentColor: '#00E5FF', coilTiers: 3, hasArcPylons: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'High-Voltage Clean Mast', values: { colorway: 'storm_steel', accentColor: '#FF3B6B', coilTiers: 4, hasArcPylons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arc_capacitor_node', 'railgun_defense_turret', 'cryo_obelisk_tower', 'power_conduit_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeLightningBoltGeo, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tesla_copper', 'storm_steel', 'arcane_brass'], 'tesla_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTiers = clampInt(options.coilTiers, 2, 4, 3);
    const hasArcPylons = options.hasArcPylons !== undefined ? Boolean(options.hasArcPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTiers, hasArcPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tesla_copper: { stone: '#68707C', armor: '#3A424E', copper: '#C97B42', steel: '#B4C0CC', ceramic: '#E8EEF5', glow: '#00E5FF' },
        storm_steel: { stone: '#5A626E', armor: '#2D3542', copper: '#8FA2B8', steel: '#CFD8E3', ceramic: '#DDE6F0', glow: '#38B6FF' },
        arcane_brass: { stone: '#645E6A', armor: '#352F44', copper: '#D4A24C', steel: '#B8B4C4', ceramic: '#F2EAD8', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tesla_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.56 * S,
        plinthH: 0.28 * S,
        pedestalW: 1.98 * S,
        pedestalH: 1.44 * S,
        pedestalD: 1.98 * S,
        pedestalTaper: 0.88,
        collarY: (0.28 + 1.44 - 0.04) * S,
        yawPivotY: (0.28 + 1.44 + 0.14) * S,
        coilSpacing: 0.42 * S,
        mastH: (0.76 + coilTiers * 0.42) * S,
        toroidY: (0.76 + coilTiers * 0.42 + 0.22) * S,
        rToroidMajor: 0.56 * S,
        rToroidTube: 0.16 * S,
        rOrb: 0.25 * S,
        rCoilBase: 0.54 * S,
        rPylonOrbit: 0.84 * S,
        rRotor: 0.66 * S,
        rGauge: 0.14 * S
    });

    const matStone = makeMat('mat_tesla_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tesla_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.50, metalness: 0.24, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matCopper = makeMat('mat_tesla_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_tesla_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matCeramic = makeMat('mat_tesla_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.18, metalness: 0.06, clearcoat: 0.35, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_tesla_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_tesla_glass', 'glass_clear', {
        color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false
    });
    const matArc = makeMat('mat_tesla_arc', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.68,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.68,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    registerMaterialEffect(matArc, { pulseHz: 2.8, pulseAmpRange: [0.75, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tesla_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_stone) matByName.mat_tesla_stone.color.set(p.stone);
        if (matByName.mat_tesla_armor) matByName.mat_tesla_armor.color.set(p.armor);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_steel) matByName.mat_tesla_steel.color.set(p.steel);
        if (matByName.mat_tesla_ceramic) matByName.mat_tesla_ceramic.color.set(p.ceramic);
        if (matByName.mat_tesla_arc) {
            matByName.mat_tesla_arc.color.set(g);
            setDayEmissive(matByName.mat_tesla_arc, g, 0.68);
            setNightEmissive(matByName.mat_tesla_arc, g, 1.85);
        }
    });

    const makeOctagonPts = (r) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * Math.PI * 0.25;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const plinth = markNamedPart(makeMesh('tesla_plinth', bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.14 * S, bevelSegments: 2 })), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthRim = makeMesh('tesla_plinth_rim', makeBeveledExtrude(makeOctagonPts(L.rPlinth - 0.12 * S), 0.10 * S, 0.025 * S, { axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2 }), matArmor);
    plinthRim.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(plinthRim);

    const anchorBoltGeo = makeRoundedBox(0.11 * S, 0.07 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const a = i * Math.PI * 0.25;
        const rBolt = L.rPlinth * 0.84;
        const bolt = makeMesh(`tesla_plinth_bolt_${i + 1}`, anchorBoltGeo, matSteel);
        bolt.position.set(Math.cos(a) * rBolt, L.plinthH + 0.03 * S, Math.sin(a) * rBolt);
        bolt.rotation.y = -a;
        animGroup.add(bolt);
    }
    anchorBoltGeo.dispose();

    const pedBaseY = L.plinthH + 0.06 * S;
    const pedestal = markNamedPart(makeMesh('tesla_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.14 * S, 2, 2.45, L.pedestalTaper)), matArmor));
    pedestal.position.set(0, pedBaseY + L.pedestalH * 0.5 - 0.04 * S, 0);
    animGroup.add(pedestal);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 1.18 * S, 0.36 * S, 0.05 * S, 2, 2.5, 0.72));
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const bt = makeMesh(`tesla_buttress_${bi}`, buttressGeo, matStone);
        bt.position.set(sx * L.pedestalW * 0.44, pedBaseY + 0.56 * S, sz * L.pedestalD * 0.44);
        bt.rotation.y = Math.atan2(sx, sz);
        animGroup.add(bt);
    }
    buttressGeo.dispose();

    const frontHatch = markNamedPart(makeMesh('tesla_front_hatch', makeRecessedPanel(0.76 * S, 0.92 * S, 0.18 * S, 0.09 * S, 0.10 * S, 0.02 * S), matSteel));
    mountOnBounds(frontHatch, pedestal, '+z', 0.015 * S, [0, -0.06 * S, 0], animGroup);

    const hatchHandle = makeMesh('tesla_hatch_handle', makeRoundedBox(0.26 * S, 0.06 * S, 0.08 * S, 0.018 * S, 1, 2.5), matCopper);
    hatchHandle.position.set(0.16 * S, -0.02 * S, 0.09 * S);
    frontHatch.add(hatchHandle);

    const matHazardDecal = makeCanvasDecal('mat_tesla_hazard', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1E242E', primaryColor: pal.copper, accentColor: glowHex });
        ctx2d.fillStyle = '#F5C438';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.56, h * 0.18);
        ctx2d.lineTo(w * 0.34, h * 0.54);
        ctx2d.lineTo(w * 0.50, h * 0.54);
        ctx2d.lineTo(w * 0.42, h * 0.84);
        ctx2d.lineTo(w * 0.68, h * 0.44);
        ctx2d.lineTo(w * 0.52, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-9000', w * 0.5, h * 0.94, w * 0.84);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('tesla_hazard_plaque', frontHatch, matHazardDecal, [0.54 * S, 0.66 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

    const finGeo = makeRoundedBox(1.06 * S, 0.07 * S, 0.16 * S, 0.018 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`tesla_rear_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, pedBaseY + 0.30 * S + f * 0.24 * S, -(L.pedestalD * 0.48 + 0.02 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPort = makeMesh('tesla_rear_port', makeLatheProfile([[0, 0], [0.20 * S, 0], [0.20 * S, 0.06 * S], [0.14 * S, 0.06 * S], [0.14 * S, 0.18 * S], [0, 0.18 * S]], 14), matCopper);
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(0, pedBaseY + 0.56 * S, -L.pedestalD * 0.48);
    animGroup.add(rearPort);

    const txX = L.pedestalW * 0.5 + 0.20 * S;
    const txBox = markNamedPart(makeMesh('tesla_side_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.82 * S, 0.68 * S, 0.06 * S, 2, 2.45)), matArmor));
    txBox.position.set(txX, L.plinthH + 0.42 * S, 0.06 * S);
    animGroup.add(txBox);

    const bushingGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.075 * S, 0.06 * S], [0.045 * S, 0.10 * S], [0.07 * S, 0.14 * S], [0.04 * S, 0.18 * S], [0.055 * S, 0.22 * S], [0, 0.24 * S]], 10);
    for (const [ki, kz] of [[1, -0.18 * S], [2, 0.06 * S], [3, 0.30 * S]]) {
        const bush = makeMesh(`tesla_tx_bushing_${ki}`, bushingGeo, matCeramic);
        bush.position.set(txX, L.plinthH + 0.81 * S, kz);
        animGroup.add(bush);
    }
    bushingGeo.dispose();

    const dialHousing = makeMesh('tesla_gauge_bezel', makeLatheProfile([[0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.06 * S], [L.rGauge * 0.98, 0.07 * S], [0, 0.07 * S]], 16), matCopper);
    dialHousing.rotation.z = -Math.PI * 0.5;
    dialHousing.position.set(txX + 0.21 * S, L.plinthH + 0.52 * S, 0.06 * S);
    animGroup.add(dialHousing);

    const matDialDecal = makeCanvasDecal('mat_tesla_volt_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('tesla_volt_dial', dialHousing, matDialDecal, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const txCableGeo = makeTaperedTube([
        [txX - 0.04 * S, L.plinthH + 0.68 * S, -0.22 * S],
        [txX - 0.08 * S, L.plinthH + 1.02 * S, -0.34 * S],
        [L.pedestalW * 0.42, L.plinthH + 1.12 * S, -0.20 * S]
    ], 0.055 * S, 12, 8);
    animGroup.add(makeMesh('tesla_tx_conduit', txCableGeo, matRubber));
    txCableGeo.dispose();

    const gndX = -(L.pedestalW * 0.5 + 0.18 * S);
    const gndBlock = makeMesh('tesla_ground_bank', makeRoundedBox(0.32 * S, 0.52 * S, 0.54 * S, 0.05 * S, 2, 2.5), matStone);
    gndBlock.position.set(gndX, L.plinthH + 0.26 * S, -0.04 * S);
    animGroup.add(gndBlock);
    for (const [gi, gz] of [[1, -0.16 * S], [2, 0.08 * S]]) {
        makeStrutBetween(`tesla_ground_rod_${gi}`, [gndX, L.plinthH + 0.50 * S, gz], [-(L.pedestalW * 0.42), L.plinthH + 0.92 * S, gz], 0.036 * S, matCopper, { parent: animGroup, embed: 0.03 * S });
    }

    const slewBase = markNamedPart(makeMesh('tesla_slew_base', makeLatheProfile([
        [0, 0], [0.84 * S, 0], [0.84 * S, 0.12 * S], [0.76 * S, 0.18 * S], [0, 0.18 * S]
    ], 18), matSteel));
    slewBase.position.set(0, L.collarY, 0);
    animGroup.add(slewBase);

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = markNamedPart(makeMesh('tesla_turret_deck', makeLatheProfile([
        [0, -0.04 * S], [0.88 * S, -0.04 * S], [0.92 * S, 0.06 * S], [0.82 * S, 0.22 * S], [0.58 * S, 0.28 * S], [0, 0.28 * S]
    ], 18), matArmor));
    turretYaw.add(turretDeck);

    const mastPts = [[0, 0.18 * S], [0.34 * S, 0.18 * S], [0.32 * S, 0.42 * S]];
    const ribCount = coilTiers * 2 + 1;
    for (let r = 0; r < ribCount; r++) {
        const y0 = 0.44 * S + (r / ribCount) * (L.mastH - 0.52 * S);
        const y1 = y0 + 0.11 * S;
        const rBase = (0.30 - (r / ribCount) * 0.10) * S;
        mastPts.push([rBase * 0.84, y0], [rBase * 1.18, (y0 + y1) * 0.5], [rBase * 0.84, y1]);
    }
    mastPts.push([0.18 * S, L.mastH], [0, L.mastH]);
    const centralMast = markNamedPart(makeMesh('tesla_central_mast', makeLatheProfile(mastPts, 16), matCeramic));
    turretYaw.add(centralMast);

    for (let t = 0; t < coilTiers; t++) {
        const cy = (0.72 + t * L.coilSpacing) * S;
        const rCoil = L.rCoilBase - t * 0.055 * S;
        const rTube = (0.088 - t * 0.008) * S;
        const coilGeo = new THREE.TorusGeometry(rCoil, rTube, 10, 22);
        coilGeo.rotateX(Math.PI * 0.5);
        const coilMesh = markNamedPart(makeMesh(`tesla_coil_tier_${t + 1}`, coilGeo, matCopper));
        coilMesh.position.set(0, cy, 0);
        turretYaw.add(coilMesh);
        coilGeo.dispose();

        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3 + t * 0.4;
            makeStrutBetween(
                `tesla_coil_brace_${t + 1}_${b + 1}`,
                [Math.cos(ang) * 0.16 * S, cy, Math.sin(ang) * 0.16 * S],
                [Math.cos(ang) * (rCoil - rTube * 0.4), cy, Math.sin(ang) * (rCoil - rTube * 0.4)],
                0.028 * S, matSteel, { parent: turretYaw, embed: 0.025 * S }
            );
        }
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, 0.46 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.042 * S, 8, 20);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('tesla_rotor_ring', rotorRingGeo, matSteel)));
    rotorRingGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.06 * S, 0.016 * S, 1, 2.5));
    for (let v = 0; v < 4; v++) {
        const ang = v * Math.PI * 0.5;
        const vane = makeMesh(`tesla_rotor_vane_${v + 1}`, vaneGeo, matCopper);
        vane.position.set(Math.cos(ang) * L.rRotor, 0, Math.sin(ang) * L.rRotor);
        vane.rotation.y = -ang;
        rotorPivot.add(vane);
        makeStrutBetween(`tesla_rotor_spoke_${v + 1}`, [0, 0, 0], [Math.cos(ang) * L.rRotor, 0, Math.sin(ang) * L.rRotor], 0.026 * S, matSteel, { parent: rotorPivot, embed: 0.02 * S });
    }
    vaneGeo.dispose();

    const crownNeck = makeMesh('tesla_crown_neck', makeLatheProfile([[0, 0], [0.26 * S, 0], [0.34 * S, 0.14 * S], [0.22 * S, 0.24 * S], [0, 0.24 * S]], 16), matCopper);
    crownNeck.position.set(0, L.mastH - 0.06 * S, 0);
    turretYaw.add(crownNeck);

    const toroidGeo = new THREE.TorusGeometry(L.rToroidMajor, L.rToroidTube, 14, 26);
    toroidGeo.rotateX(Math.PI * 0.5);
    const crownToroid = markNamedPart(makeMesh('tesla_crown_toroid', toroidGeo, matCopper));
    crownToroid.position.set(0, L.toroidY, 0);
    turretYaw.add(crownToroid);
    toroidGeo.dispose();

    const fwdProng = markNamedPart(makeMesh('tesla_fwd_prong', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.06 * S, 0.26 * S], [0.08 * S, 0.32 * S], [0, 0.36 * S]], 12), matSteel));
    fwdProng.rotation.x = Math.PI * 0.5;
    fwdProng.position.set(0, L.toroidY, L.rToroidMajor + L.rToroidTube * 0.5);
    turretYaw.add(fwdProng);

    const spikeGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.032 * S, 0.24 * S], [0.052 * S, 0.29 * S], [0, 0.32 * S]], 10);
    for (let s = 0; s < 4; s++) {
        const ang = (s + 0.5) * Math.PI * 0.5;
        const sp = makeMesh(`tesla_crown_spike_${s + 1}`, spikeGeo, matSteel);
        sp.position.set(Math.cos(ang) * (L.rToroidMajor + 0.08 * S), L.toroidY + 0.08 * S, Math.sin(ang) * (L.rToroidMajor + 0.08 * S));
        sp.rotation.set(Math.sin(ang) * 0.58, 0, -Math.cos(ang) * 0.58);
        turretYaw.add(sp);
    }
    spikeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.toroidY + 0.16 * S, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 1.2 }
    }));
    const coreCrystal = markNamedPart(makeMesh('tesla_plasma_core', makeFaceted(new THREE.OctahedronGeometry(L.rOrb * 0.62, 0)), matArc, false));
    const coreGlass = markNamedPart(makeMesh('tesla_plasma_glass', new THREE.SphereGeometry(L.rOrb, 16, 12), matGlass, false));
    const coreBandGeo = new THREE.TorusGeometry(L.rOrb * 1.06, 0.026 * S, 8, 20);
    coreBandGeo.rotateX(Math.PI * 0.5);
    const coreBand = makeMesh('tesla_core_ring', coreBandGeo, matCopper);
    corePivot.add(coreCrystal, coreGlass, coreBand);
    coreBandGeo.dispose();

    if (hasArcPylons) {
        const tipGeo = new THREE.SphereGeometry(0.11 * S, 12, 10);
        const pylonCollarGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.15 * S, 0.08 * S], [0.10 * S, 0.16 * S], [0, 0.16 * S]], 12);
        const pylonTopY = L.toroidY - 0.18 * S;
        for (let p = 0; p < 3; p++) {
            const ang = Math.PI * 0.5 + (p * Math.PI * 2) / 3;
            const bx = Math.cos(ang) * 0.72 * S;
            const bz = Math.sin(ang) * 0.72 * S;
            const tx = Math.cos(ang) * L.rPylonOrbit;
            const tz = Math.sin(ang) * L.rPylonOrbit;

            makeStrutBetween(`tesla_arc_pylon_${p + 1}`, [bx, 0.12 * S, bz], [tx, pylonTopY, tz], [0.09 * S, 0.055 * S], matArmor, { parent: turretYaw, embed: 0.04 * S });
            const collar = makeMesh(`tesla_pylon_collar_${p + 1}`, pylonCollarGeo, matCeramic);
            collar.position.set(bx, 0.18 * S, bz);
            turretYaw.add(collar);

            const tip = markNamedPart(makeMesh(`tesla_pylon_tip_${p + 1}`, tipGeo, matCopper));
            tip.position.set(tx, pylonTopY + 0.05 * S, tz);
            turretYaw.add(tip);

            const targetX = Math.cos(ang) * L.rToroidMajor;
            const targetZ = Math.sin(ang) * L.rToroidMajor;
            const boltGeo = makeLightningBoltGeo(
                [tx, pylonTopY + 0.06 * S, tz],
                [targetX, L.toroidY + 0.02 * S, targetZ],
                { segments: 7, jaggedness: 0.09 * S, radius: 0.022 * S, branches: 1, seed: 31 + p * 17 }
            );
            const bolt = markNamedPart(makeMesh(`tesla_arc_bolt_${p + 1}`, boltGeo, matArc, false));
            bolt.userData.allowFloat = true;
            turretYaw.add(bolt);
            boltGeo.dispose();
        }
        tipGeo.dispose();
        pylonCollarGeo.dispose();
    }

    addSocket('turret_muzzle', corePivot, [0, 0, L.rOrb + 0.06 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_emitter', corePivot, [0, L.rOrb + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.pedestalD * 0.5 + 0.22 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('port_a', animGroup, [0, pedBaseY + 0.56 * S, -L.pedestalD * 0.5 - 0.14 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, pedestal], { name: 'col_tesla_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYaw, { name: 'col_tesla_spire', type: 'capsule', parentNode: turretYaw, layer: 'mechanism' });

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