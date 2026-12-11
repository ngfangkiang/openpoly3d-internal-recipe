// Asset: galvanized_stock_tank | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | AlignMode: auto-bottom

export const meta = {
    id: 'galvanized_stock_tank',
    name: 'Galvanized Stock Tank',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_source', 'crafting_outdoor_station', 'rustic_decoration'],
    sceneTags: ['outdoor', 'prop', 'rustic', 'water', 'farm', 'camping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_zinc', options: ['weathered_zinc', 'brushed_steel', 'rustic_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankDepth: { type: 'number', group: 'proportion', default: 0.62, min: 0.45, max: 0.85, step: 0.05 },
        tankLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.20, max: 2.10, step: 0.15 },
        filledRatio: { type: 'number', group: 'structure', default: 0.82, min: 0.0, max: 1.0, step: 0.10 },
        hasWaterPipe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Zinc Tank', values: { colorway: 'weathered_zinc', accentColor: '', tankDepth: 0.62, tankLength: 1.65, filledRatio: 0.82, hasWaterPipe: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Oval Tub', values: { colorway: 'brushed_steel', accentColor: '', tankDepth: 0.45, tankLength: 1.20, filledRatio: 0.50, hasWaterPipe: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Rustic Trough', values: { colorway: 'rustic_copper', accentColor: '', tankDepth: 0.85, tankLength: 2.10, filledRatio: 0.95, hasWaterPipe: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Glowing Well', values: { colorway: 'weathered_zinc', accentColor: '#00E5FF', tankDepth: 0.62, tankLength: 1.65, filledRatio: 0.85, hasWaterPipe: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Steel Basin', values: { colorway: 'brushed_steel', accentColor: '', tankDepth: 0.55, tankLength: 1.80, filledRatio: 0.00, hasWaterPipe: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'golden_elixir_flask', 'wooden_rustic_crate', 'camp_cooking_hearth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse parameters
    const colorway = pick(options.colorway, ['weathered_zinc', 'brushed_steel', 'rustic_copper'], 'weathered_zinc');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankDepth = clamp(options.tankDepth, 0.45, 0.85, 0.62);
    const tankLength = clamp(options.tankLength, 1.20, 2.10, 1.65);
    const filledRatio = clamp(options.filledRatio, 0.00, 1.00, 0.82);
    const hasWaterPipe = options.hasWaterPipe !== undefined ? Boolean(options.hasWaterPipe) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tankDepth, tankLength, filledRatio, hasWaterPipe, nightMode, scale: S });

    // Design Color Palettes
    const PALETTES = {
        weathered_zinc: { primary: '#7F8994', trim: '#50565F', metal: '#B8C4D0', liquid: '#2A6EB4', glow: '#00E5FF' },
        brushed_steel: { primary: '#9EABB5', trim: '#67717A', metal: '#D2DCE6', liquid: '#3F88C5', glow: '#00E5FF' },
        rustic_copper: { primary: '#B16E49', trim: '#6B422B', metal: '#D4A24C', liquid: '#4CA1A3', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_zinc;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway });
    
    // Exact layout dimensions
    const L = strictLayout({
        S,
        tankL: tankLength * S,
        tankW: 0.85 * S,
        tankH: tankDepth * S,
        rimThick: 0.045 * S,
        bottomLift: 0.02 * S,
        wallThick: 0.024 * S
    });

    // PBR Material Setup
    const matTankPrimary = makeMat('mat_tank_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.45, 
        microTexture: true, microKind: 'metal', normalScale: 0.35,
        aoMode: 'warm', aoAxis: 'y'
    });
    const matTankTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.50,
        aoMode: 'cool', aoAxis: 'radial'
    });
    const matHardware = makeMat('mat_tank_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matWater = makeMat('mat_tank_water', 'glass_clear', {
        color: pal.liquid, roughness: 0.08, metalness: 0.35,
        transparentLayer: 'inner', surfaceFinish: 'glossy'
    });
    const matPipeGlow = makeMat('mat_tank_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_zinc;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_primary) matByName.mat_tank_primary.color.set(p.primary);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_hardware) matByName.mat_tank_hardware.color.set(p.metal);
        if (matByName.mat_tank_water) matByName.mat_tank_water.color.set(p.liquid);
        if (matByName.mat_tank_glow) {
            matByName.mat_tank_glow.color.set(g);
            setDayEmissive(matByName.mat_tank_glow, g, 0.25);
            setNightEmissive(matByName.mat_tank_glow, g, 1.60);
        }
    });

    // 1. Core Oval Tub Construction
    // Base hollow cavity using recessed panel
    const tankBase = markNamedPart(makeMesh('tank_tub_base', makeRecessedPanel(L.tankL, L.tankH, L.tankW, L.rimThick, L.tankH - L.bottomLift, L.wallThick, { upAxis: '+y' }), matTankPrimary));
    tankBase.position.set(0, L.tankH * 0.5, 0);
    animGroup.add(tankBase);

    // Decorative corrugated side panels (Classic Galvanized look)
    const ribCount = 3;
    const ribGeo = makeRoundedBox(L.tankL * 1.01, 0.032 * S, L.tankW * 1.01, 0.016 * S, 3, 2.5);
    for (let i = 0; i < ribCount; i++) {
        const hPct = (i + 0.5) / ribCount;
        const ribY = L.bottomLift + hPct * (L.tankH - L.bottomLift - 0.06 * S);
        const rib = makeMesh(`tank_body_corrugation_${i}`, ribGeo, matTankTrim);
        rib.position.set(0, ribY, 0);
        tankBase.add(rib);
    }
    ribGeo.dispose();

    // 2. Heavy Duty Reinforced Rim & End-Caps
    const upperRim = makeMesh('tank_upper_reinforced_rim', makeRoundedBox(L.tankL + 0.02 * S, 0.045 * S, L.tankW + 0.02 * S, 0.022 * S, 3, 2.6), matTankTrim);
    upperRim.position.set(0, L.tankH * 0.5 - 0.01 * S, 0);
    tankBase.add(upperRim);

    // Domed rivets around the reinforced rim
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const rivetPositions = [];
    const stepCount = 8;
    for (let i = 0; i <= stepCount; i++) {
        const t = i / stepCount;
        const x = (t - 0.5) * L.tankL * 0.92;
        rivetPositions.push([x, L.tankH * 0.5 + 0.01 * S, L.tankW * 0.485]);
        rivetPositions.push([x, L.tankH * 0.5 + 0.01 * S, -L.tankW * 0.485]);
    }
    rivetPositions.forEach(([rx, ry, rz], index) => {
        const rivet = makeMesh(`tank_rim_rivet_${index}`, rivetGeo, matHardware);
        rivet.position.set(rx, ry, rz);
        animGroup.add(rivet);
    });
    rivetGeo.dispose();

    // 3. Liquid Layer inside Tub
    if (filledRatio > 0.01) {
        const waterHeight = L.bottomLift + (L.tankH - L.bottomLift - L.wallThick) * filledRatio;
        const waterPlinth = makeMesh('tank_liquid_level', makeRoundedBox(L.tankL - L.wallThick * 2, 0.015 * S, L.tankW - L.wallThick * 2, 0.012 * S, 3, 2.2), matWater);
        waterPlinth.position.set(0, waterHeight, 0);
        animGroup.add(waterPlinth);
    }

    // 4. Solid Brass Drain Plug / Affordance (Lower-Left Base)
    const plugOffset = makeOffsetGroup(animGroup, 'drain_plug_offset', { pos: [-L.tankL * 0.42, L.bottomLift * 1.5, L.tankW * 0.48 + 0.01 * S] });
    const plugCore = makeMesh('tank_drain_spud', makeRoundedBox(0.06 * S, 0.06 * S, 0.03 * S, 0.015 * S, 2, 2.2), matHardware);
    plugCore.rotation.x = Math.PI * 0.5;
    plugOffset.add(plugCore);

    const plugCap = makeMesh('tank_drain_plug_hex', makeRoundedBox(0.035 * S, 0.035 * S, 0.02 * S, 0.008 * S, 2, 2.2), matHardware);
    plugCap.position.set(0, 0, 0.015 * S);
    plugOffset.add(plugCap);

    // 5. Modular Intake pipe & Sci-fi Accent Core
    if (hasWaterPipe) {
        const pipePivot = mountPivotAtLocal('intake_pipe_pivot', animGroup, [L.tankL * 0.40, L.tankH - 0.01 * S, 0], {
            role: 'mechanism', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-15, 15] }
        });
        
        // Curved pipe feeding down into the tank
        const pipePath = [
            new THREE.Vector3(0, 0.45 * S, 0),
            new THREE.Vector3(0, 0.40 * S, 0.12 * S),
            new THREE.Vector3(0, 0.05 * S, 0.22 * S),
            new THREE.Vector3(0, -0.05 * S, 0.25 * S)
        ];
        const pipeGeo = makeTaperedTube(pipePath, 0.032 * S, 8, 8, { profile: 'round', capEnds: true });
        const pipeMesh = makeMesh('tank_feed_pipe', pipeGeo, matHardware);
        pipePivot.add(pipeMesh);

        // Pipe mounting bracket on back rim
        const bracketGeo = makeRoundedBox(0.12 * S, 0.12 * S, 0.16 * S, 0.02 * S, 2, 2.2);
        const bracket = makeMesh('tank_pipe_mount_bracket', bracketGeo, matTankTrim);
        bracket.position.set(0, 0.18 * S, 0.02 * S);
        pipePivot.add(bracket);
        bracketGeo.dispose();

        // Glowing filter cylinder inside bracket (Visual Feedback & Energy Indicator)
        const glowGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.09 * S, 12);
        const glowCore = makeMesh('tank_pipe_glow_core', glowGeo, matPipeGlow);
        glowCore.position.set(0, 0.18 * S, 0.02 * S);
        glowCore.rotation.x = Math.PI * 0.5;
        pipePivot.add(glowCore);
        glowGeo.dispose();
    }

    // 6. Decal Graphics (Vintage / Industrial Stamps)
    const matStapleDecal = makeCanvasDecal('mat_industrial_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D212A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 36px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RUSTIC STOCK TANK', w * 0.5, h * 0.42, w * 0.85);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('RD-990-OUTDOOR', w * 0.5, h * 0.72, w * 0.85);
    }, { width: 512, height: 160, transparent: false });

    // Mount structural decal on front tub face
    mountSurfaceDecal('tank_front_decal_panel', tankBase, matStapleDecal, [0.46 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Sockets & Colliders
    addSocket('bucket_mount_anchor', animGroup, [0, L.tankH + 0.02 * S, -L.tankW * 0.42], [0, 0, 0], { accepts: ['interactive_latch', 'vfx_signifier'] });
    addAutoCollider(animGroup, { name: 'col_tank_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}