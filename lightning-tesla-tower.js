// Asset: lightning_tesla_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Rotary high-voltage Tesla defense spire with copper induction coils, counter-rotating collector ring & plasma arcs.

export const meta = {
    id: 'lightning_tesla_tower',
    name: 'Lightning Tesla Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_coil', 'energy_core', 'night_glow'],
    sceneTags: ['tower_defense', 'turret', 'tesla', 'lightning', 'electric', 'coil', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_cobalt', options: ['copper_cobalt', 'brass_crimson', 'steel_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCapacitorPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Tesla Spire', values: { colorway: 'copper_cobalt', accentColor: '', coilRings: 3, hasCapacitorPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Coil', values: { colorway: 'copper_cobalt', accentColor: '', coilRings: 2, hasCapacitorPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Overcharge Tower', values: { colorway: 'brass_crimson', accentColor: '', coilRings: 4, hasCapacitorPylons: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Storm Surge', values: { colorway: 'steel_emerald', accentColor: '#00E5FF', coilRings: 3, hasCapacitorPylons: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Bare Condenser', values: { colorway: 'brass_crimson', accentColor: '#FF9E2C', coilRings: 4, hasCapacitorPylons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_frost_spire', 'cannon_bastion_tower', 'tesla_power_pylon', 'storm_arc_projectile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeLightningBoltGeo, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_cobalt', 'brass_crimson', 'steel_emerald'], 'copper_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 2, 4, 3);
    const hasCapacitorPylons = options.hasCapacitorPylons !== undefined ? Boolean(options.hasCapacitorPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasCapacitorPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        copper_cobalt: { armor: '#3A506B', stone: '#68717D', copper: '#C87544', brass: '#D4A24C', ceramic: '#DCE6F0', iron: '#353C46', glow: '#00E5FF' },
        brass_crimson: { armor: '#7D303A', stone: '#6E6A68', copper: '#D48A46', brass: '#E0B454', ceramic: '#EFE6D8', iron: '#383840', glow: '#FF9E2C' },
        steel_emerald: { armor: '#2E6254', stone: '#626D6B', copper: '#B87B52', brass: '#C9A858', ceramic: '#D8EBE6', iron: '#323A40', glow: '#36F5C4' }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spireExtraH = (coilRings - 2) * 0.42;
    const L = strictLayout({
        S,
        coilRings,
        hasCapacitorPylons,
        rPlinthBot: 1.62 * S,
        rPlinthTop: 1.38 * S,
        plinthH: 0.42 * S,
        baseW: 1.72 * S,
        baseH: 1.56 * S,
        baseD: 1.72 * S,
        baseTaper: 0.86,
        slewH: 0.28 * S,
        rSlew: 0.78 * S,
        yawY: (0.42 + 1.56 + 0.22) * S,
        spireH: (2.15 + spireExtraH) * S,
        rColBot: 0.46 * S,
        rColTop: 0.26 * S,
        rotorLocalY: (1.58 + spireExtraH * 0.85) * S,
        rRotor: 0.92 * S,
        orbLocalY: (2.52 + spireExtraH) * S,
        rOrb: 0.40 * S,
        rToroid: 0.64 * S,
        finialTipLocalY: 0.92 * S,
        rGauge: 0.16 * S
    });

    const matStone = makeMat('mat_tesla_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tesla_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.35, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_tesla_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matCeramic = makeMat('mat_tesla_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.36, metalness: 0.06, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_tesla_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_tesla_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_tesla_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_tesla_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matArc = makeMat('mat_tesla_arc', 'emissive_core', {
        color: '#E8FCFF', roughness: 0.12, metalness: 0.04, aoAxis: 'uniform',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.5, pulseAmpRange: [0.82, 1.32] });
    registerMaterialEffect(matArc, { pulseHz: 3.2, pulseAmpRange: [0.65, 1.45] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_stone) matByName.mat_tesla_stone.color.set(p.stone);
        if (matByName.mat_tesla_armor) matByName.mat_tesla_armor.color.set(p.armor);
        if (matByName.mat_tesla_ceramic) matByName.mat_tesla_ceramic.color.set(p.ceramic);
        if (matByName.mat_tesla_iron) matByName.mat_tesla_iron.color.set(p.iron);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_brass) matByName.mat_tesla_brass.color.set(p.brass);
        if (matByName.mat_tesla_plasma) {
            matByName.mat_tesla_plasma.color.set(g);
            setDayEmissive(matByName.mat_tesla_plasma, g, 0.38);
            setNightEmissive(matByName.mat_tesla_plasma, g, 1.65);
        }
        if (matByName.mat_tesla_arc) {
            setDayEmissive(matByName.mat_tesla_arc, g, 0.62);
            setNightEmissive(matByName.mat_tesla_arc, g, 1.85);
        }
    });

    const hazardDecalMat = makeCanvasDecal('mat_tesla_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.16);
        ctx2d.lineTo(w * 0.82, h * 0.72);
        ctx2d.lineTo(w * 0.18, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#1C2026';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.53, h * 0.29);
        ctx2d.lineTo(w * 0.42, h * 0.50);
        ctx2d.lineTo(w * 0.51, h * 0.50);
        ctx2d.lineTo(w * 0.46, h * 0.67);
        ctx2d.lineTo(w * 0.60, h * 0.45);
        ctx2d.lineTo(w * 0.51, h * 0.45);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F2B705';
        ctx2d.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.87, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });

    const gaugeDecalMat = makeCanvasDecal('mat_tesla_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#F4EFE2';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.76, -Math.PI * 0.25, Math.PI * 0.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = w * 0.025;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.62, cy + Math.sin(ang) * r * 0.62);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.84, cy + Math.sin(ang) * r * 0.84);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B3038';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = `bold ${Math.round(h * 0.12)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', cx, cy + r * 0.52, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.08 });

    // --- 1. Stepped Octagonal Foundation Plinth ---
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.18 * S],
        [L.rPlinthBot - 0.10 * S, 0.24 * S],
        [L.rPlinthTop, 0.24 * S],
        [L.rPlinthTop, L.plinthH - 0.04 * S],
        [L.rPlinthTop - 0.08 * S, L.plinthH],
        [0, L.plinthH]
    ], 8, null, 38);
    const plinthMesh = markNamedPart(makeMesh('tesla_foundation_plinth', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.26 * S, 0.03 * S, 1, 2.5));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rCleat = L.rPlinthBot - 0.16 * S;
        const cleat = makeMesh(`plinth_anchor_cleat_${i + 1}`, cleatGeo, matIron);
        cleat.position.set(Math.cos(ang) * rCleat, 0.14 * S, Math.sin(ang) * rCleat);
        cleat.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // --- 2. Armored Generator Pedestal & Corner Buttresses ---
    const baseBotY = L.plinthH - 0.03 * S;
    const baseMesh = markNamedPart(makeMesh(
        'tesla_generator_pedestal',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.14 * S, 2, 2.4, L.baseTaper),
        matArmor
    ));
    baseMesh.position.set(0, baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseMesh);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.baseH * 0.94, 0.36 * S, 0.045 * S, 2, 2.5, 0.78));
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const rButt = L.baseW * 0.58;
        const butt = makeMesh(`pedestal_buttress_${i + 1}`, buttressGeo, matIron);
        butt.position.set(Math.cos(ang) * rButt, baseBotY + L.baseH * 0.45, Math.sin(ang) * rButt);
        butt.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(butt);
    }
    buttressGeo.dispose();

    // --- 3. Front (+Z) Recessed Access Hatch & Voltage Decal ---
    const hatchH = 0.88 * S;
    const hatchW = 0.82 * S;
    const hatchD = 0.28 * S;
    const hatchCenterY = baseBotY + L.baseH * 0.46;
    const hatchBotFrac = (hatchCenterY - hatchH * 0.5 - baseBotY) / L.baseH;
    const zWallAtHatchBot = L.baseD * 0.5 * (1 - (1 - L.baseTaper) * Math.max(0, hatchBotFrac));
    const hatchRecess = 0.09 * S;
    const hatchCenterZ = zWallAtHatchBot + hatchRecess + 0.02 * S;
    const hatchMesh = markNamedPart(makeMesh(
        'tesla_front_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, hatchRecess, 0.02 * S, { face: '+z' }),
        matIron
    ));
    hatchMesh.position.set(0, hatchCenterY, hatchCenterZ);
    animGroup.add(hatchMesh);

    mountSurfaceDecal('tesla_hazard_badge', hatchMesh, hazardDecalMat, [0.54 * S, 0.54 * S], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const handleGeo = makeRoundedBox(0.06 * S, 0.22 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    const hatchHandle = makeMesh('tesla_hatch_handle', handleGeo, matBrass);
    hatchHandle.position.set(hatchW * 0.34, hatchCenterY, hatchCenterZ + hatchD * 0.5 + 0.02 * S);
    animGroup.add(hatchHandle);
    handleGeo.dispose();

    // --- 4. Rear (-Z) Cooling Radiator Bay & Dual Conduits (back_34 polish) ---
    const radMesh = markNamedPart(makeMesh(
        'tesla_rear_radiator',
        makeRecessedPanel(0.92 * S, 0.96 * S, 0.26 * S, 0.08 * S, 0.09 * S, 0.02 * S, { face: '-z' }),
        matIron
    ));
    radMesh.position.set(0, baseBotY + L.baseH * 0.50, -(zWallAtHatchBot + 0.09 * S));
    animGroup.add(radMesh);

    const finGeo = makeRoundedBox(0.68 * S, 0.055 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`radiator_fin_${f + 1}`, finGeo, matCopper);
        fin.position.set(0, baseBotY + L.baseH * (0.32 + f * 0.12), -(zWallAtHatchBot + 0.16 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        const pipePts = [
            [sx * 0.34 * S, baseBotY + L.baseH * 0.82, -(L.baseD * 0.44)],
            [sx * 0.42 * S, baseBotY + L.baseH * 0.72, -(L.baseD * 0.62)],
            [sx * 0.42 * S, baseBotY + 0.26 * S, -(L.baseD * 0.62)],
            [sx * 0.36 * S, baseBotY + 0.06 * S, -(L.baseD * 0.48)]
        ];
        const rearPipe = makeMesh(`rear_cooling_pipe_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.048 * S, 16, 8), matCopper);
        animGroup.add(rearPipe);
    }

    // --- 5. Asymmetric Hero Flank Accents (Strictly below yawY - 0.14*S for 360° sweep clearance) ---
    const boxX = L.baseW * 0.5 + 0.14 * S;
    const meterBox = markNamedPart(makeMesh('tesla_voltmeter_box', makeRoundedBox(0.32 * S, 0.56 * S, 0.46 * S, 0.04 * S, 2, 2.5), matIron));
    meterBox.position.set(boxX, baseBotY + L.baseH * 0.48, 0.12 * S);
    animGroup.add(meterBox);

    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.06 * S],
        [L.rGauge * 0.96, 0.08 * S], [0, 0.08 * S]
    ], 16, null, 35);
    const gaugeBezel = makeMesh('tesla_voltmeter_bezel', bezelGeo, matBrass);
    gaugeBezel.rotation.z = -Math.PI * 0.5;
    gaugeBezel.position.set(boxX + 0.14 * S, baseBotY + L.baseH * 0.55, 0.12 * S);
    animGroup.add(gaugeBezel);

    mountSurfaceDecal('tesla_voltmeter_dial', gaugeBezel, gaugeDecalMat, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const cablePts = [
        [boxX, baseBotY + L.baseH * 0.22, 0.12 * S],
        [boxX + 0.12 * S, baseBotY + 0.22 * S, 0.04 * S],
        [L.baseW * 0.46, baseBotY + 0.08 * S, -0.06 * S]
    ];
    animGroup.add(makeMesh('voltmeter_feeder_cable', makeTaperedTube(cablePts, 0.042 * S, 12, 8), matRubber));

    const breakerX = -(L.baseW * 0.5 + 0.12 * S);
    const breakerBox = markNamedPart(makeMesh('tesla_breaker_housing', makeRoundedBox(0.26 * S, 0.48 * S, 0.36 * S, 0.035 * S, 2, 2.5), matIron));
    breakerBox.position.set(breakerX, baseBotY + L.baseH * 0.46, -0.08 * S);
    animGroup.add(breakerBox);

    makeStrutBetween(
        'breaker_throw_lever',
        [breakerX - 0.10 * S, baseBotY + L.baseH * 0.48, -0.08 * S],
        [breakerX - 0.26 * S, baseBotY + L.baseH * 0.62, -0.08 * S],
        0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
    );
    const leverKnob = makeMesh('breaker_lever_knob', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matCopper);
    leverKnob.position.set(breakerX - 0.26 * S, baseBotY + L.baseH * 0.62, -0.08 * S);
    animGroup.add(leverKnob);

    // --- 6. Optional Flanking Ground Capacitor Pylons (Clamped strictly inside plinth & below yawY) ---
    if (L.hasCapacitorPylons) {
        const capStackGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.22 * S, 0.16 * S],
            [0.14 * S, 0.22 * S], [0.20 * S, 0.32 * S], [0.13 * S, 0.40 * S],
            [0.19 * S, 0.50 * S], [0.12 * S, 0.58 * S], [0.16 * S, 0.68 * S],
            [0.11 * S, 0.78 * S], [0, 0.80 * S]
        ], 14, null, 34);
        const capCrownGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 0.85 });
        const pylonAngles = [-Math.PI * 0.25, -Math.PI * 0.75, Math.PI * 0.75];
        for (let p = 0; p < pylonAngles.length; p++) {
            const ang = pylonAngles[p];
            const rPyl = L.rPlinthTop - 0.24 * S;
            const px = Math.cos(ang) * rPyl;
            const pz = Math.sin(ang) * rPyl;
            const pylFoot = makeMesh(`cap_pylon_foot_${p + 1}`, makeRoundedBox(0.36 * S, 0.16 * S, 0.36 * S, 0.03 * S, 1, 2.5), matIron);
            pylFoot.position.set(px, L.plinthH + 0.05 * S, pz);
            pylFoot.rotation.y = -ang;
            const pylBody = markNamedPart(makeMesh(`cap_pylon_stack_${p + 1}`, capStackGeo, matCeramic));
            pylBody.position.set(px, L.plinthH + 0.10 * S, pz);
            const pylCap = makeMesh(`cap_pylon_cap_${p + 1}`, capCrownGeo, matBrass);
            pylCap.position.set(px, L.plinthH + 0.92 * S, pz);
            animGroup.add(pylFoot, pylBody, pylCap);

            const busPts = [
                [px, L.plinthH + 0.86 * S, pz],
                [px * 0.72, L.plinthH + 1.18 * S, pz * 0.72],
                [Math.cos(ang) * (L.baseW * 0.42), baseBotY + L.baseH * 0.76, Math.sin(ang) * (L.baseD * 0.42)]
            ];
            animGroup.add(makeMesh(`cap_pylon_busbar_${p + 1}`, makeTaperedTube(busPts, 0.034 * S, 12, 8), matCopper));
        }
        capStackGeo.dispose();
        capCrownGeo.dispose();
    }

    // --- 7. Slew-Ring Bearing Collar ---
    const slewBaseY = baseBotY + L.baseH - 0.04 * S;
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.08 * S, 0], [L.rSlew + 0.08 * S, 0.10 * S],
        [L.rSlew, 0.14 * S], [L.rSlew, L.slewH - 0.04 * S],
        [L.rSlew - 0.08 * S, L.slewH], [0, L.slewH]
    ], 16, null, 36);
    const slewMesh = markNamedPart(makeMesh('tesla_slew_ring', slewGeo, matIron));
    slewMesh.position.set(0, slewBaseY, 0);
    animGroup.add(slewMesh);

    const boltGeo = makeRoundedBox(0.07 * S, 0.08 * S, 0.07 * S, 0.015 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bolt = makeMesh(`slew_clamp_bolt_${b + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rSlew + 0.02 * S), slewBaseY + 0.11 * S, Math.sin(ang) * (L.rSlew + 0.02 * S));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // --- 8. Rotary Spire Hierarchy: turret_yaw_pivot -> rotor_pivot & core_pivot ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    }));

    // Central ribbed porcelain insulator column
    const colPairs = [[0, -0.06 * S], [L.rColBot + 0.08 * S, -0.06 * S], [L.rColBot + 0.08 * S, 0.14 * S]];
    const ribSteps = L.coilRings * 2 + 2;
    for (let i = 0; i <= ribSteps; i++) {
        const t = i / ribSteps;
        const y = 0.14 * S + t * (L.spireH - 0.14 * S);
        const rBase = L.rColBot * (1 - t) + L.rColTop * t;
        const rRib = i % 2 === 1 ? rBase + 0.09 * S : rBase - 0.03 * S;
        colPairs.push([rRib, y]);
    }
    colPairs.push([L.rColTop + 0.06 * S, L.spireH + 0.06 * S], [0, L.spireH + 0.06 * S]);
    const columnMesh = markNamedPart(makeMesh('tesla_insulator_column', makeLatheProfile(colPairs, 18, null, 34), matCeramic));
    turretYawPivot.add(columnMesh);

    // Copper toroidal induction coil rings + 3 radial brass isolator brackets per ring
    const coilYStart = 0.34 * S;
    const coilYEnd = L.rotorLocalY - 0.24 * S;
    for (let c = 0; c < L.coilRings; c++) {
        const u = L.coilRings > 1 ? c / (L.coilRings - 1) : 0.5;
        const cy = coilYStart + u * (coilYEnd - coilYStart);
        const rRing = (0.86 - u * 0.20) * S;
        const tubeR = (0.092 - u * 0.012) * S;
        const torusGeo = new THREE.TorusGeometry(rRing, tubeR, 10, 24);
        torusGeo.rotateX(Math.PI * 0.5);
        const coilMesh = markNamedPart(makeMesh(`tesla_induction_coil_${c + 1}`, torusGeo, matCopper));
        coilMesh.position.set(0, cy, 0);
        turretYawPivot.add(coilMesh);

        const rColAtY = L.rColBot * (1 - cy / L.spireH) + L.rColTop * (cy / L.spireH);
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + c * (Math.PI / 3);
            makeStrutBetween(
                `coil_${c + 1}_bracket_${k + 1}`,
                [Math.cos(ang) * (rColAtY - 0.04 * S), cy, Math.sin(ang) * (rColAtY - 0.04 * S)],
                [Math.cos(ang) * (rRing - tubeR * 0.4), cy, Math.sin(ang) * (rRing - tubeR * 0.4)],
                0.036 * S, matBrass, { parent: turretYawPivot, embed: 0.03 * S }
            );
        }
    }

    // Counter-rotating energy collector ring & 3 curved discharge prongs (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.rotorLocalY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -26, spinAxis: 'y' }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.09 * S], [0.38 * S, -0.09 * S], [0.42 * S, 0], [0.38 * S, 0.09 * S], [0, 0.09 * S]
    ], 16, null, 34);
    rotorPivot.add(makeMesh('rotor_collector_hub', hubGeo, matIron));

    const collectorTorus = new THREE.TorusGeometry(L.rRotor, 0.055 * S, 10, 24);
    collectorTorus.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rotor_collector_ring', collectorTorus, matBrass)));

    const prongTipLocal = [];
    for (let p = 0; p < 3; p++) {
        const ang = (p / 3) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        makeStrutBetween(
            `rotor_spoke_${p + 1}`,
            [ca * 0.34 * S, 0, sa * 0.34 * S],
            [ca * L.rRotor, 0, sa * L.rRotor],
            0.038 * S, matIron, { parent: rotorPivot, embed: 0.03 * S }
        );
        const prongPts = [
            [ca * L.rRotor, -0.02 * S, sa * L.rRotor],
            [ca * (L.rRotor + 0.14 * S), 0.32 * S, sa * (L.rRotor + 0.14 * S)],
            [ca * (L.rRotor * 0.78), 0.78 * S, sa * (L.rRotor * 0.78)]
        ];
        rotorPivot.add(makeMesh(`rotor_arc_prong_${p + 1}`, makeTaperedTube(prongPts, [0.052 * S, 0.042 * S, 0.024 * S], 12, 8), matCopper));
        const tipX = ca * (L.rRotor * 0.78), tipY = 0.78 * S, tipZ = sa * (L.rRotor * 0.78);
        const tipBall = makeMesh(`rotor_prong_tip_${p + 1}`, makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.015 }), matGlow, false);
        tipBall.position.set(tipX, tipY, tipZ);
        rotorPivot.add(tipBall);
        prongTipLocal.push([tipX, tipY, tipZ]);
    }

    // --- 9. Top Capacitor Toroid, Energy Core & Lightning Arcs (core_pivot) ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.orbLocalY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.04 * S, 0.04 * S] },
        idleMotion: { bobAmpMeters: 0.025 * S, bobHz: 1.4 }
    }));

    const neckPost = makeMesh('core_support_neck', makeLatheProfile([
        [0, -0.44 * S], [0.22 * S, -0.44 * S], [0.18 * S, -0.18 * S], [0.24 * S, -0.08 * S], [0, -0.08 * S]
    ], 14, null, 34), matIron);
    corePivot.add(neckPost);

    const topToroidGeo = new THREE.TorusGeometry(L.rToroid, 0.13 * S, 12, 24);
    topToroidGeo.rotateX(Math.PI * 0.5);
    const topToroid = markNamedPart(makeMesh('tesla_top_toroid_crown', topToroidGeo, matBrass));
    topToroid.position.set(0, -0.12 * S, 0);
    corePivot.add(topToroid);

    const plasmaOrb = markNamedPart(makeMesh('tesla_plasma_orb', makeSmoothBlob(L.rOrb, { wSeg: 14, hSeg: 12, amp: 0.025 }), matGlow, false));
    plasmaOrb.position.set(0, 0.14 * S, 0);
    corePivot.add(plasmaOrb);

    for (let r = 0; r < 3; r++) {
        const ang = (r / 3) * Math.PI * 2 + Math.PI / 6;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const ribPts = [
            [ca * L.rToroid, -0.12 * S, sa * L.rToroid],
            [ca * (L.rOrb + 0.14 * S), 0.16 * S, sa * (L.rOrb + 0.14 * S)],
            [ca * 0.08 * S, 0.56 * S, sa * 0.08 * S]
        ];
        corePivot.add(makeMesh(`orb_cage_rib_${r + 1}`, makeTaperedTube(ribPts, [0.036 * S, 0.030 * S, 0.026 * S], 12, 8), matCopper));
    }

    const finialGeo = makeLatheProfile([
        [0, 0.46 * S], [0.14 * S, 0.46 * S], [0.10 * S, 0.58 * S],
        [0.055 * S, 0.72 * S], [0.085 * S, 0.78 * S], [0.03 * S, 0.88 * S], [0, L.finialTipLocalY]
    ], 12, null, 34);
    corePivot.add(markNamedPart(makeMesh('tesla_lightning_finial', finialGeo, matBrass)));

    // 3 Stylized Lightning Arcs leaping from collector prongs to plasma orb
    const orbRelY = L.orbLocalY - L.rotorLocalY + 0.14 * S;
    for (let a = 0; a < 3; a++) {
        const pA = prongTipLocal[a];
        const ang = (a / 3) * Math.PI * 2;
        const pB = [Math.cos(ang) * L.rOrb * 0.85, orbRelY, Math.sin(ang) * L.rOrb * 0.85];
        const boltGeo = makeLightningBoltGeo(pA, pB, {
            segments: 7, jaggedness: 0.14 * S, radius: 0.026 * S, branches: 1, seed: 41 + a * 17
        });
        const boltMesh = makeMesh(`tesla_arc_bolt_${a + 1}`, boltGeo, matArc, false);
        boltMesh.receiveShadow = false;
        rotorPivot.add(boltMesh);
    }

    // --- 10. Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', corePivot, [0, L.finialTipLocalY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthBot + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYawPivot, [0, L.orbLocalY + L.finialTipLocalY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('port_a', animGroup, [-L.rPlinthTop, L.plinthH + 0.42 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_tesla_base', type: 'box', parentNode: animGroup,
        center: [0, (L.plinthH + L.baseH) * 0.5, 0],
        halfExtents: [L.rPlinthBot * 0.92, (L.plinthH + L.baseH) * 0.5, L.rPlinthBot * 0.92],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tesla_spire', type: 'capsule', parentNode: turretYawPivot,
        center: [0, (L.orbLocalY + L.finialTipLocalY) * 0.5, 0],
        radius: L.rRotor * 0.96,
        height: L.orbLocalY + L.finialTipLocalY,
        axis: 'y', layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}