// Asset: flame_thrower_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: 360-deg yaw turret, elevating pitch cradle, prismatic recoil, dual/single nozzle & blast shield

export const meta = {
    id: 'flame_thrower_turret',
    name: 'Flame Thrower Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'night_beacon', 'vfx_emitter'],
    sceneTags: ['turret', 'flamethrower', 'tower_defense', 'rts', 'fire', 'pyro', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'crimson_foundry', 'tactical_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        dualNozzle: { type: 'boolean', group: 'structure', default: true },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Twin Burner', values: { colorway: 'hazard_amber', accentColor: '', barrelLength: 1.25, dualNozzle: true, hasArmorShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Torch', values: { colorway: 'tactical_olive', accentColor: '', barrelLength: 0.95, dualNozzle: false, hasArmorShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Foundry Inferno', values: { colorway: 'crimson_foundry', accentColor: '', barrelLength: 1.55, dualNozzle: true, hasArmorShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Watch Ignited', values: { colorway: 'hazard_amber', accentColor: '#FF5A1F', barrelLength: 1.4, dualNozzle: true, hasArmorShield: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Shielded Furnace Cannon', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', barrelLength: 1.1, dualNozzle: false, hasArmorShield: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gatling_defense_turret', 'mortar_bunker_tower', 'cryo_freeze_turret', 'fuel_depot_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'crimson_foundry', 'tactical_olive'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.95, 1.55, 1.25);
    const dualNozzle = options.dualNozzle !== undefined ? Boolean(options.dualNozzle) : true;
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, dualNozzle, hasArmorShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_amber: { armor: '#D9822B', tank: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', stone: '#6E7580', glow: '#FF7A1A', lens: '#00E5FF' },
        crimson_foundry: { armor: '#B8383B', tank: '#2E343E', iron: '#343A44', brass: '#DFB054', stone: '#666D78', glow: '#FF9E2C', lens: '#00E5FF' },
        tactical_olive: { armor: '#4E6B47', tank: '#C85A28', iron: '#3A4048', brass: '#C99B48', stone: '#70777E', glow: '#FF8424', lens: '#38E8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.28 * S,
        plinthH: 0.24 * S,
        rCollar: 1.02 * S,
        collarH: 0.16 * S,
        shaftW: 1.18 * S,
        shaftH: 0.92 * S,
        shaftD: 1.18 * S,
        slewY: 1.38 * S,
        rDeck: 0.78 * S,
        deckH: 0.18 * S,
        headW: 0.96 * S,
        headH: 0.60 * S,
        headD: 1.06 * S,
        trunnionRelY: 0.44 * S,
        trunnionZ: 0.36 * S,
        barrelLen: barrelLength * S,
        recoilStroke: 0.14 * S,
        rTank: 0.24 * S,
        rGauge: 0.11 * S,
        rBeacon: 0.068 * S
    });

    const matStone = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTank = makeMat('mat_turret_tank', 'secondary_trim', {
        color: pal.tank, roughness: 0.34, metalness: 0.18, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_turret_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: '#262A30', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matLens = makeMat('mat_turret_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.18,
        emissive: pal.lens, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: pal.lens, dayEmissiveIntensity: 0.22, nightEmissive: pal.lens, nightEmissiveIntensity: 0.95
    });
    const matGlow = makeMat('mat_turret_flame_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_tank) matByName.mat_turret_tank.color.set(p.tank);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_iron) matByName.mat_turret_iron.color.set(p.iron);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.stone);
        if (matByName.mat_turret_flame_core) {
            matByName.mat_turret_flame_core.color.set(g);
            setDayEmissive(matByName.mat_turret_flame_core, g, 0.35);
            setNightEmissive(matByName.mat_turret_flame_core, g, 1.65);
        }
    });

    // ---- 1. Static Octagonal Reinforced Base & Pedestal (Strictly below slewY - 0.05*S) ----
    const octPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const plinthGeo = makeBeveledExtrude(octPts(L.rPlinth), L.plinthH, 0.028 * S, { axis: 'z', bevelSegments: 2 });
    plinthGeo.rotateX(-Math.PI * 0.5);
    const plinthMesh = markNamedPart(makeMesh('turret_plinth_base', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = makeBeveledExtrude(octPts(L.rCollar), L.collarH, 0.022 * S, { axis: 'z', bevelSegments: 2 });
    collarGeo.rotateX(-Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('turret_base_collar', collarGeo, matIron));
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.44 * S, 0.03 * S, 2, 2.4));
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.032 * S], [0.032 * S, 0.045 * S], [0, 0.045 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const dist = 0.86 * S;
        const foot = makeMesh(`base_outrigger_${i + 1}`, outriggerGeo, matArmor);
        foot.position.set(Math.sin(ang) * dist, L.plinthH + 0.10 * S, Math.cos(ang) * dist);
        foot.rotation.y = ang;
        const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (dist + 0.11 * S), L.plinthH + 0.21 * S, Math.cos(ang) * (dist + 0.11 * S));
        animGroup.add(foot, bolt);
    }
    outriggerGeo.dispose();
    boltGeo.dispose();

    const shaftBaseY = L.plinthH + L.collarH - 0.02 * S;
    const shaftMesh = markNamedPart(makeMesh(
        'turret_pedestal_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.08 * S, 2, 2.4, 0.88)),
        matArmor
    ));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const hatchGeo = makeRecessedPanel(0.56 * S, 0.48 * S, 0.10 * S, 0.06 * S, 0.055 * S, 0.015 * S);
    const hatchMesh = markNamedPart(makeMesh('pedestal_service_hatch', hatchGeo, matIron));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.015 * S, [0, -0.04 * S, 0], animGroup);
    hatchGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_turret_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        for (let sx = -h; sx < w + h; sx += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 68);
            ctx2d.lineTo(sx + 32, h - 68);
            ctx2d.lineTo(sx + 68, h);
            ctx2d.lineTo(sx + 36, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FF5A1F';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 48);
        ctx2d.quadraticCurveTo(w * 0.72, 165, w * 0.58, 250);
        ctx2d.quadraticCurveTo(w * 0.5, 290, w * 0.42, 250);
        ctx2d.quadraticCurveTo(w * 0.28, 165, w * 0.5, 48);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFD24C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 118);
        ctx2d.quadraticCurveTo(w * 0.60, 190, w * 0.5, 250);
        ctx2d.quadraticCurveTo(w * 0.40, 190, w * 0.5, 118);
        ctx2d.fill();
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PYRO-04', w * 0.5, h - 102, w * 0.84);
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('pedestal_hazard_decal', hatchMesh, matHazardDecal, [0.40 * S, 0.34 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric low-profile fuel manifold & pressure gauge on +X side (strictly below slewY - 0.08*S)
    const pumpBox = markNamedPart(makeMesh('base_fuel_pump', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.40 * S, 0.42 * S, 0.03 * S, 2, 2.4)), matIron));
    pumpBox.position.set(L.shaftW * 0.5 + 0.10 * S, shaftBaseY + 0.28 * S, 0);
    animGroup.add(pumpBox);

    const portFlangeGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S], [0.095 * S, 0.04 * S], [0.095 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const portFlange = makeMesh('base_fuel_port', portFlangeGeo, matBrass);
    portFlange.rotation.z = -Math.PI * 0.5;
    portFlange.position.set(L.shaftW * 0.5 + 0.24 * S, shaftBaseY + 0.26 * S, 0);
    animGroup.add(portFlange);
    portFlangeGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.06 * S], [L.rGauge * 0.92, 0.068 * S], [0, 0.068 * S]], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('base_pressure_gauge_body', gaugeBodyGeo, matBrass);
    gaugeBody.position.set(L.shaftW * 0.5 + 0.10 * S, shaftBaseY + 0.34 * S, 0.20 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_turret_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3038';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D9383A';
        ctx2d.lineWidth = 20;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#1C2026';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.34); ctx2d.stroke();
        ctx2d.fillStyle = '#2A3038';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 18, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });
    mountSurfaceDecal('base_pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric power conduit box on -X side (strictly below slewY - 0.08*S)
    const conduitBox = makeMesh('base_power_junction', makeRoundedBox(0.20 * S, 0.36 * S, 0.34 * S, 0.025 * S, 2, 2.4), matIron);
    conduitBox.position.set(-(L.shaftW * 0.5 + 0.06 * S), shaftBaseY + 0.26 * S, -0.06 * S);
    animGroup.add(conduitBox);
    const conduitPipe = makeMesh(
        'base_power_conduit',
        makeTaperedTube([
            [-(L.shaftW * 0.5 + 0.06 * S), shaftBaseY + 0.42 * S, -0.06 * S],
            [-(L.shaftW * 0.5 + 0.06 * S), shaftBaseY + 0.64 * S, -0.06 * S],
            [-(L.shaftW * 0.40), shaftBaseY + 0.72 * S, -0.06 * S]
        ], 0.036 * S, 10, 8),
        matRubber
    );
    animGroup.add(conduitPipe);

    // Stationary slew ring gear at top of pedestal
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, 0.74 * S, 0.65 * S, 0.46), 0.13 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    slewGearGeo.rotateX(-Math.PI * 0.5);
    const slewGear = markNamedPart(makeMesh('turret_slew_gear', slewGearGeo, matBrass));
    slewGear.position.set(0, L.slewY - 0.06 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // ---- 2. Rotating Turret Head (turret_yaw_pivot, 360-deg Y-axis) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.68], [L.rDeck * 0.92, L.deckH], [0, L.deckH]
    ], 18);
    const deckMesh = markNamedPart(makeMesh('turret_rotary_deck', deckGeo, matIron));
    turretYaw.add(deckMesh);
    deckGeo.dispose();

    const headMesh = markNamedPart(makeMesh(
        'turret_armored_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.06 * S, 2, 2.35, 0.90)),
        matArmor
    ));
    headMesh.position.set(0, L.deckH + L.headH * 0.5 - 0.02 * S, -0.06 * S);
    turretYaw.add(headMesh);

    const topCap = makeMesh('turret_top_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.10 * S, 0.54 * S, 0.025 * S, 2, 2.4)), matIron);
    topCap.position.set(0, L.deckH + L.headH + 0.02 * S, -0.10 * S);
    turretYaw.add(topCap);

    // Side cooling louvers via makeRecessedPanel with upAxis +x/-x (zero rotation)
    const louverGeoR = makeRecessedPanel(0.08 * S, 0.30 * S, 0.44 * S, 0.04 * S, 0.045 * S, 0.012 * S, { upAxis: '-x' });
    const louverGeoL = makeRecessedPanel(0.08 * S, 0.30 * S, 0.44 * S, 0.04 * S, 0.045 * S, 0.012 * S, { upAxis: '+x' });
    const louverL = makeMesh('turret_vent_l', louverGeoL, matIron);
    louverL.position.set(L.headW * 0.48, L.deckH + L.headH * 0.50, 0.04 * S);
    const louverR = makeMesh('turret_vent_r', louverGeoR, matIron);
    louverR.position.set(-L.headW * 0.48, L.deckH + L.headH * 0.50, 0.04 * S);
    turretYaw.add(louverL, louverR);
    louverGeoL.dispose();
    louverGeoR.dispose();

    // Rear heat-exchanger grille
    const rearGrille = makeMesh('turret_rear_grille', makeRecessedPanel(0.56 * S, 0.34 * S, 0.08 * S, 0.045 * S, 0.045 * S, 0.012 * S, { upAxis: '-z' }), matIron);
    rearGrille.position.set(0, L.deckH + L.headH * 0.48, -L.headD * 0.5 - 0.05 * S);
    turretYaw.add(rearGrille);

    // Pressurized Fuel Tanks & Braided Hoses (Structure knob: dualNozzle)
    if (dualNozzle) {
        const tankGeo = makeLatheProfile([
            [0, -0.36 * S], [L.rTank * 0.65, -0.34 * S], [L.rTank, -0.24 * S],
            [L.rTank, 0.24 * S], [L.rTank * 0.65, 0.34 * S], [0, 0.36 * S]
        ], 16);
        const strapGeo = new THREE.TorusGeometry(L.rTank + 0.012 * S, 0.018 * S, 8, 18);
        strapGeo.rotateX(Math.PI * 0.5);
        const capGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.06 * S], [0.05 * S, 0.09 * S], [0, 0.09 * S]], 10);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const tankGroup = new THREE.Group();
            tankGroup.position.set(sgn * 0.64 * S, L.deckH + 0.36 * S, -0.30 * S);
            tankGroup.rotation.x = -0.22;
            tankGroup.add(markNamedPart(makeMesh(`napalm_tank_${sideTag}`, tankGeo, matTank)));
            for (const sy of [-0.15 * S, 0.15 * S]) {
                const strap = makeMesh(`tank_strap_${sideTag}_${sy > 0 ? 't' : 'b'}`, strapGeo, matBrass);
                strap.position.y = sy;
                tankGroup.add(strap);
            }
            const cap = makeMesh(`tank_cap_${sideTag}`, capGeo, matBrass);
            cap.position.y = 0.34 * S;
            tankGroup.add(cap);
            turretYaw.add(tankGroup);

            makeStrutBetween(
                `tank_bracket_${sideTag}`,
                [sgn * 0.44 * S, L.deckH + 0.32 * S, -0.26 * S],
                [sgn * 0.58 * S, L.deckH + 0.34 * S, -0.30 * S],
                0.045 * S, matIron, { parent: turretYaw, embed: 0.03 * S }
            );
            const hose = makeMesh(
                `fuel_hose_${sideTag}`,
                makeTaperedTube([
                    [sgn * 0.64 * S, L.deckH + 0.72 * S, -0.38 * S],
                    [sgn * 0.52 * S, L.deckH + 0.80 * S, -0.18 * S],
                    [sgn * 0.34 * S, L.deckH + 0.56 * S, 0.06 * S]
                ], 0.038 * S, 12, 8),
                matRubber
            );
            turretYaw.add(hose);
        }
        tankGeo.dispose();
        strapGeo.dispose();
        capGeo.dispose();
    } else {
        const singleTankGeo = makeLatheProfile([
            [0, -0.46 * S], [L.rTank * 0.85, -0.42 * S], [L.rTank * 1.15, -0.30 * S],
            [L.rTank * 1.15, 0.30 * S], [L.rTank * 0.85, 0.42 * S], [0, 0.46 * S]
        ], 16);
        singleTankGeo.rotateZ(Math.PI * 0.5);
        const centerTank = markNamedPart(makeMesh('napalm_tank_center', singleTankGeo, matTank));
        centerTank.position.set(0, L.deckH + 0.46 * S, -0.74 * S);
        turretYaw.add(centerTank);
        singleTankGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTank * 1.15 + 0.012 * S, 0.02 * S, 8, 18);
        bandGeo.rotateY(Math.PI * 0.5);
        for (const sx of [-0.22 * S, 0.22 * S]) {
            const band = makeMesh(`center_tank_strap_${sx > 0 ? 'l' : 'r'}`, bandGeo, matBrass);
            band.position.set(sx, L.deckH + 0.46 * S, -0.74 * S);
            turretYaw.add(band);
            makeStrutBetween(
                `center_tank_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx, L.deckH + 0.36 * S, -0.52 * S],
                [sx, L.deckH + 0.42 * S, -0.68 * S],
                0.042 * S, matIron, { parent: turretYaw, embed: 0.03 * S }
            );
        }
        bandGeo.dispose();

        const centerHose = makeMesh(
            'fuel_hose_center',
            makeTaperedTube([
                [0, L.deckH + 0.72 * S, -0.72 * S],
                [0, L.deckH + 0.84 * S, -0.42 * S],
                [0, L.deckH + 0.58 * S, -0.10 * S]
            ], 0.048 * S, 12, 8),
            matRubber
        );
        turretYaw.add(centerHose);
    }

    // Hero Asymmetric Turret Accents: Left Thermal Sensor Pod + Right Status Beacon & Exhaust Stack
    const sensorPod = markNamedPart(makeMesh('turret_thermal_sensor', makeRoundedBox(0.24 * S, 0.22 * S, 0.30 * S, 0.03 * S, 2, 2.4), matIron));
    sensorPod.position.set(0.32 * S, L.deckH + L.headH + 0.08 * S, 0.16 * S);
    const sensorLens = makeMesh('turret_sensor_lens', new THREE.SphereGeometry(0.068 * S, 12, 10), matLens, false);
    sensorLens.scale.set(1, 1, 0.55);
    sensorLens.position.set(0.32 * S, L.deckH + L.headH + 0.08 * S, 0.30 * S);
    const antennaRod = makeStrutBetween(
        'turret_comm_antenna',
        [0.36 * S, L.deckH + L.headH + 0.18 * S, 0.06 * S],
        [0.38 * S, L.deckH + L.headH + 0.62 * S, 0.02 * S],
        [0.016 * S, 0.008 * S], matBrass, { parent: turretYaw, embed: 0.02 * S }
    );
    turretYaw.add(sensorPod, sensorLens);
    void antennaRod;

    const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.045 * S], [0.060 * S, 0.07 * S], [0, 0.07 * S]], 10), matIron);
    beaconBase.position.set(-0.32 * S, L.deckH + L.headH - 0.01 * S, -0.26 * S);
    const beaconBulb = markNamedPart(makeMesh('turret_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beaconBulb.position.set(-0.32 * S, L.deckH + L.headH + 0.085 * S, -0.26 * S);
    const exhaustPipe = makeMesh(
        'turret_exhaust_stack',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.28 * S], [0.095 * S, 0.34 * S], [0.072 * S, 0.35 * S], [0, 0.30 * S]], 12),
        matIron
    );
    exhaustPipe.position.set(-0.34 * S, L.deckH + L.headH - 0.04 * S, -0.02 * S);
    turretYaw.add(beaconBase, beaconBulb, exhaustPipe);

    // Twin Front Trunnion Cheeks supporting barrel_pitch_pivot
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.40 * S, 0.38 * S, 0.025 * S, 2, 2.4));
    const axleCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`trunnion_cheek_${tag}`, cheekGeo, matIron);
        cheek.position.set(sgn * 0.41 * S, L.trunnionRelY - 0.04 * S, L.trunnionZ);
        const cap = makeMesh(`trunnion_cap_${tag}`, axleCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.46 * S, L.trunnionRelY, L.trunnionZ);
        turretYaw.add(cheek, cap);
    }
    cheekGeo.dispose();
    axleCapGeo.dispose();

    // ---- 3. Elevating Weapon Cradle (barrel_pitch_pivot, X-axis) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionRelY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const receiverMesh = markNamedPart(makeMesh(
        'weapon_ignition_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.38 * S, 0.56 * S, 0.04 * S, 2, 2.4)),
        matIron
    ));
    receiverMesh.position.set(0, 0, 0.08 * S);
    barrelPitch.add(receiverMesh);

    const finGeo = makeRoundedBox(0.56 * S, 0.07 * S, 0.042 * S, 0.01 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`receiver_heat_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, 0.21 * S, -0.10 * S + f * 0.11 * S);
        barrelPitch.add(fin);
    }
    finGeo.dispose();

    const ventSlitGeo = makeRoundedBox(0.025 * S, 0.08 * S, 0.26 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const slit = makeMesh(`combustion_vent_${sgn > 0 ? 'l' : 'r'}`, ventSlitGeo, matGlow, false);
        slit.position.set(sgn * 0.345 * S, 0.02 * S, 0.10 * S);
        barrelPitch.add(slit);
    }
    ventSlitGeo.dispose();

    if (hasArmorShield) {
        const shieldMain = markNamedPart(makeMesh(
            'turret_blast_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.68 * S, 0.08 * S, 0.024 * S, 2, 2.4)),
            matArmor
        ));
        shieldMain.position.set(0, 0.18 * S, 0.36 * S);
        shieldMain.rotation.x = -0.22;
        barrelPitch.add(shieldMain);

        const shieldWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.58 * S, 0.34 * S, 0.02 * S, 2, 2.4));
        const rivetGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = makeMesh(`blast_shield_wing_${tag}`, shieldWingGeo, matArmor);
            wing.position.set(sgn * 0.56 * S, 0.14 * S, 0.22 * S);
            wing.rotation.y = -sgn * 0.28;
            barrelPitch.add(wing);

            for (const ry of [-0.18 * S, 0.18 * S]) {
                const riv = makeMesh(`shield_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sgn * 0.48 * S, ry, 0.042 * S);
                shieldMain.add(riv);
            }
        }
        shieldWingGeo.dispose();
        rivetGeo.dispose();

        const matShieldEmblem = makeCanvasDecal('mat_shield_flame_emblem', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E222A';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#F2B705';
            ctx2d.lineWidth = 18;
            ctx2d.stroke();
            ctx2d.fillStyle = '#FF5A1F';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.14);
            ctx2d.quadraticCurveTo(w * 0.78, h * 0.48, w * 0.62, h * 0.78);
            ctx2d.quadraticCurveTo(w * 0.5, h * 0.88, w * 0.38, h * 0.78);
            ctx2d.quadraticCurveTo(w * 0.22, h * 0.48, w * 0.5, h * 0.14);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFE066';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.36);
            ctx2d.quadraticCurveTo(w * 0.63, h * 0.58, w * 0.5, h * 0.78);
            ctx2d.quadraticCurveTo(w * 0.37, h * 0.58, w * 0.5, h * 0.36);
            ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });
        mountSurfaceDecal('shield_flame_emblem', shieldMain, matShieldEmblem, [0.30 * S, 0.30 * S], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, parent: shieldMain
        });
    }

    // ---- 4. Prismatic Recoiling Flame Barrels (recoil_pivot, -Z slide) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0.28 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const buildFlameBarrel = (namePrefix, xOffset, rBarrel, rNozzle) => {
        const bLen = L.barrelLen;
        const barrelGeo = makeLatheProfile([
            [0, -0.06 * S],
            [rBarrel * 1.15, -0.06 * S],
            [rBarrel * 1.15, bLen * 0.18],
            [rBarrel, bLen * 0.20],
            [rBarrel, bLen * 0.76],
            [rBarrel * 1.20, bLen * 0.78],
            [rNozzle, bLen * 0.96],
            [rNozzle * 0.84, bLen],
            [rBarrel * 0.68, bLen * 0.86],
            [0, bLen * 0.84]
        ], 16);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh(`${namePrefix}_barrel`, barrelGeo, matIron));
        barrelMesh.position.set(xOffset, 0, 0);
        recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(rBarrel * 1.16, 0.022 * S, 8, 16);
        for (let r = 0; r < 3; r++) {
            const ring = makeMesh(`${namePrefix}_cooling_ring_${r + 1}`, ringGeo, matBrass);
            ring.position.set(xOffset, 0, bLen * (0.30 + r * 0.18));
            recoilPivot.add(ring);
        }
        ringGeo.dispose();

        const coreGeo = new THREE.SphereGeometry(rBarrel * 0.66, 10, 8);
        const coreMesh = makeMesh(`${namePrefix}_igniter_core`, coreGeo, matGlow, false);
        coreMesh.scale.set(1, 1, 1.35);
        coreMesh.position.set(xOffset, 0, bLen * 0.89);
        recoilPivot.add(coreMesh);
        coreGeo.dispose();

        const pilotPipe = makeMesh(
            `${namePrefix}_pilot_pipe`,
            makeTaperedTube([
                [xOffset, -rBarrel * 1.15, bLen * 0.08],
                [xOffset, -rBarrel * 1.28, bLen * 0.84],
                [xOffset, -rNozzle * 0.72, bLen * 1.02]
            ], 0.020 * S, 12, 8),
            matBrass
        );
        const pilotFlame = makeMesh(`${namePrefix}_pilot_tip`, new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        pilotFlame.position.set(xOffset, -rNozzle * 0.68, bLen * 1.03);
        recoilPivot.add(pilotPipe, pilotFlame);
    };

    if (dualNozzle) {
        buildFlameBarrel('flame_l', 0.19 * S, 0.095 * S, 0.155 * S);
        buildFlameBarrel('flame_r', -0.19 * S, 0.095 * S, 0.155 * S);
        const clampBar = makeMesh('barrel_twin_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.18 * S, 0.12 * S, 0.024 * S, 2, 2.4)), matArmor);
        clampBar.position.set(0, 0, L.barrelLen * 0.56);
        recoilPivot.add(clampBar);
    } else {
        buildFlameBarrel('flame_center', 0, 0.145 * S, 0.235 * S);
        const muzzleBand = makeMesh('center_muzzle_collar', new THREE.TorusGeometry(0.22 * S, 0.026 * S, 8, 18), matBrass);
        muzzleBand.position.set(0, 0, L.barrelLen * 0.90);
        recoilPivot.add(muzzleBand);
    }

    // ---- 5. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    if (dualNozzle) {
        addSocket('turret_muzzle_l', recoilPivot, [0.19 * S, 0, L.barrelLen + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
        addSocket('turret_muzzle_r', recoilPivot, [-0.19 * S, 0, L.barrelLen + 0.05 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }
    addSocket('port_a', animGroup, [L.shaftW * 0.5 + 0.40 * S, shaftBaseY + 0.26 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, collarMesh, shaftMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_turret_barrel', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}