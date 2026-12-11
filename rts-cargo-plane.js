// Asset: rts_cargo_plane | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical high-wing RTS cargo transport with articulated rear ramp, hydraulic pistons, spinning props & tricycle gear.
// Single-root fuselage_pivot hierarchy with 512px military stencils, asymmetric SATCOM/probe accents, and night lighting.

export const meta = {
    id: 'rts_cargo_plane',
    name: 'RTS Tactical Cargo Plane',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_cargo_ramp', 'spinning_propellers'],
    sceneTags: ['rts', 'cargo_plane', 'military', 'transport', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'desert_sandstorm', 'arctic_airlift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 7.6, min: 6.6, max: 8.8, step: 0.55 },
        engineConfig: { type: 'select', group: 'structure', default: 'quad_prop', options: ['twin_prop', 'quad_prop'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Quad-Prop Airlifter',
            values: { colorway: 'tactical_olive', accentColor: '', wingSpan: 7.6, engineConfig: 'quad_prop', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Twin Tactical',
            values: { colorway: 'desert_sandstorm', accentColor: '', wingSpan: 6.6, engineConfig: 'twin_prop', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Drop Ramp Open',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', wingSpan: 8.8, engineConfig: 'quad_prop', openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Arctic Airlift',
            values: { colorway: 'arctic_airlift', accentColor: '#00E5FF', wingSpan: 7.6, engineConfig: 'quad_prop', openAmount: 0.25, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Desert Twin Cargo Open',
            values: { colorway: 'desert_sandstorm', accentColor: '#FF9E2C', wingSpan: 8.2, engineConfig: 'twin_prop', openAmount: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_supply_crate_pallet', 'rts_radar_control_tower', 'rts_airfield_runway_segment', 'rts_armored_apc'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeFuselageCockpitSection,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'desert_sandstorm', 'arctic_airlift'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRaw = clamp(options.wingSpan, 6.6, 8.8, 7.6);
    const engineConfig = pick(options.engineConfig, ['twin_prop', 'quad_prop'], 'quad_prop');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanRaw, engineConfig, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: {
            body: '#566452', belly: '#6E786C', trim: '#2E3430', stripe: '#D4A24C',
            propTip: '#E5B23A', rim: '#8C968A', light: '#FF9E2C', decalInk: '#EEF2E6'
        },
        desert_sandstorm: {
            body: '#C6AE87', belly: '#AD9774', trim: '#3D352B', stripe: '#B84A39',
            propTip: '#E5B23A', rim: '#9A8E7A', light: '#FF9E2C', decalInk: '#2E261E'
        },
        arctic_airlift: {
            body: '#DCE4EC', belly: '#9BA8B6', trim: '#2B3440', stripe: '#C93B4B',
            propTip: '#E63946', rim: '#B4C0CC', light: '#00E5FF', decalInk: '#222B36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const accentHex = resolveHex(accentColor, pal.light);
    const isQuad = engineConfig === 'quad_prop';

    const L = strictLayout({
        S,
        wingSpan: wingSpanRaw * S,
        halfSpan: wingSpanRaw * 0.5 * S,
        fuseLen: 6.40 * S,
        fuseHalfW: 0.78 * S,
        bellyY: 0.68 * S,
        deckY: 1.98 * S,
        crownY: 2.16 * S,
        wingY: 1.92 * S,
        wingZ: 0.34 * S,
        wingRootChord: 1.38 * S,
        wingTipChord: 0.66 * S,
        rNoseWheel: 0.21 * S,
        rMainWheel: 0.28 * S,
        tireWMain: 0.20 * S,
        tireWNose: 0.16 * S,
        noseGearZ: 2.08 * S,
        mainGearZ: -0.18 * S,
        sponsonX: 0.86 * S,
        bayHalfW: 0.56 * S,
        cargoFloorY: 0.78 * S,
        rampHingeZ: -1.62 * S,
        rampLen: 1.24 * S,
        tailBaseZ: -2.42 * S,
        tailTipY: 3.74 * S,
        hStabSpan: 2.90 * S,
        hStabY: 1.96 * S,
        hStabZ: -2.62 * S,
        rNacelle: 0.23 * S,
        rSpinner: 0.13 * S,
        propR: 0.62 * S,
        inEngineX: 1.48 * S,
        outEngineX: Math.min(wingSpanRaw * 0.5 * 0.68, 2.66) * S
    });

    const matBody = makeMat('mat_plane_body', 'primary_surface', {
        color: pal.body, roughness: 0.52, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_plane_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.58, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_plane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matStripe = makeMat('mat_plane_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.44, metalness: 0.08
    });
    const matSteel = makeMat('mat_plane_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_plane_chrome', 'metal_hardware', {
        color: '#D6E0EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_plane_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.80
    });
    const matPropTip = makeMat('mat_prop_tip', 'cloth_accent', {
        color: pal.propTip, roughness: 0.36, metalness: 0.06
    });
    const matTire = makeMat('mat_gear_tire', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_gear_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_gear_rotor', 'metal_hardware', {
        color: '#636B76', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_gear_caliper', 'primary_surface', {
        color: pal.stripe, roughness: 0.34, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_cockpit_glass', 'glass_clear', {
        color: '#7EC4E8', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56,
        side: THREE.FrontSide, depthWrite: false
    });
    const matCrate = makeMat('mat_cargo_crate', 'wood_natural', {
        color: '#8D6942', roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#22E568', roughness: 0.16, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.30, nightEmissive: '#22E568', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matAccentLight = makeMat('mat_accent_light', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28, nightEmissive: accentHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matWingRoundel = makeCanvasDecal('mat_wing_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.trim;
        ctx.fillRect(w * 0.08, h * 0.36, w * 0.84, h * 0.28);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.11, h * 0.43, w * 0.78, h * 0.14);
        ctx.beginPath();
        ctx.arc(cx, cy, h * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = pal.trim;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, h * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = pal.decalInk;
        ctx.fill();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const aOut = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const aIn = aOut + Math.PI / 5;
            const rOut = h * 0.21;
            const rIn = h * 0.088;
            if (i === 0) ctx.moveTo(cx + Math.cos(aOut) * rOut, cy + Math.sin(aOut) * rOut);
            else ctx.lineTo(cx + Math.cos(aOut) * rOut, cy + Math.sin(aOut) * rOut);
            ctx.lineTo(cx + Math.cos(aIn) * rIn, cy + Math.sin(aIn) * rIn);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.54, alphaTest: 0.25 });

    const matTailCode = makeCanvasDecal('mat_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.06, h * 0.14, w * 0.88, h * 0.12);
        ctx.fillRect(w * 0.06, h * 0.74, w * 0.88, h * 0.12);
        ctx.fillStyle = pal.decalInk;
        ctx.font = 'bold 124px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIR-07', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.54, alphaTest: 0.25 });

    const matHudPanel = makeCanvasDecal('mat_flight_hud', (ctx, w, h) => {
        ctx.fillStyle = '#121820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        for (let i = 0; i < 3; i++) {
            const x = 44 + i * 148;
            ctx.fillStyle = '#1C2836';
            ctx.fillRect(x, 42, 126, h - 84);
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 4;
            ctx.strokeRect(x, 42, 126, h - 84);
            ctx.beginPath();
            ctx.arc(x + 63, h * 0.5, 36, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('AIRLIFT SYS OK', w * 0.5, h - 22, w * 0.85);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const ax = rHex(applied.accentColor, p.light);
        if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.body);
        if (matByName.mat_plane_belly) matByName.mat_plane_belly.color.set(p.belly);
        if (matByName.mat_plane_trim) matByName.mat_plane_trim.color.set(p.trim);
        if (matByName.mat_plane_stripe) matByName.mat_plane_stripe.color.set(p.stripe);
        if (matByName.mat_prop_tip) matByName.mat_prop_tip.color.set(p.propTip);
        if (matByName.mat_gear_rim) matByName.mat_gear_rim.color.set(p.rim);
        if (matByName.mat_gear_caliper) matByName.mat_gear_caliper.color.set(p.stripe);
        if (matByName.mat_accent_light) {
            matByName.mat_accent_light.color.set(ax);
            setDayEmissive(matByName.mat_accent_light, ax, 0.28);
            setNightEmissive(matByName.mat_accent_light, ax, 1.6);
        }
        if (matByName.mat_flight_hud) {
            setDayEmissive(matByName.mat_flight_hud, ax, 0.35);
            setNightEmissive(matByName.mat_flight_hud, ax, 1.35);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-180, 180], z: [-45, 45] }
    }));

    // ---- 1. Main Fuselage Loft (closed watertight forward/mid body) + Upswept Beaver-Tail ----
    const fusePath = [
        [0, 0, -1.66 * S],
        [0, 0, -0.80 * S],
        [0, 0, 0.85 * S],
        [0, 0, 1.72 * S],
        [0, 0, 2.38 * S],
        [0, 0, 2.86 * S],
        [0, 0, 3.10 * S]
    ];
    const fuseStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.68 * S, 1.94 * S, 1.94 * S, 0.72 * S, 0.42 * S, { closed: true, crownY: 2.10 * S, chineY: 1.24 * S, bellyWidthRatio: 0.78 }) },
        { t: 0.18, profile: makeFuselageCockpitSection(0.77 * S, 1.98 * S, 1.98 * S, 0.68 * S, 0.46 * S, { closed: true, crownY: 2.16 * S, chineY: 1.22 * S, bellyWidthRatio: 0.80 }) },
        { t: 0.52, profile: makeFuselageCockpitSection(0.78 * S, 1.98 * S, 1.98 * S, 0.68 * S, 0.46 * S, { closed: true, crownY: 2.16 * S, chineY: 1.22 * S, bellyWidthRatio: 0.80 }) },
        { t: 0.71, profile: makeFuselageCockpitSection(0.72 * S, 1.94 * S, 1.94 * S, 0.72 * S, 0.44 * S, { closed: true, crownY: 2.10 * S, chineY: 1.24 * S, bellyWidthRatio: 0.74 }) },
        { t: 0.85, profile: makeFuselageCockpitSection(0.56 * S, 1.56 * S, 1.56 * S, 0.84 * S, 0.34 * S, { closed: true, crownY: 1.66 * S, chineY: 1.18 * S, bellyWidthRatio: 0.64 }) },
        { t: 0.95, profile: makeFuselageCockpitSection(0.32 * S, 1.32 * S, 1.32 * S, 0.96 * S, 0.20 * S, { closed: true, crownY: 1.38 * S, chineY: 1.14 * S, bellyWidthRatio: 0.54 }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.14 * S, 1.20 * S, 1.20 * S, 1.04 * S, 0.08 * S, { closed: true, crownY: 1.23 * S, chineY: 1.12 * S, bellyWidthRatio: 0.48 }) }
    ];
    const fuseGeo = makeLoftSurface(fusePath, fuseStations, { tubularSeg: 26, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const fuseMesh = markNamedPart(makeMesh('fuselage_main', fuseGeo, matBody));
    fuselagePivot.add(fuseMesh);
    fuseGeo.dispose();

    // Nose weather radome cap
    const radomeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.24 * S, 0.14 * S], [0.22 * S, 0.28 * S], [0.12 * S, 0.38 * S], [0, 0.42 * S]
    ], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = makeMesh('nose_radome', radomeGeo, matTrim);
    radomeMesh.position.set(0, 1.13 * S, 2.94 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    // Upswept rear tailcone (leaves lower cargo ramp aperture open)
    const tailConePath = [
        [0, 0, -3.28 * S],
        [0, 0, -2.56 * S],
        [0, 0, -1.96 * S],
        [0, 0, -1.56 * S]
    ];
    const tailConeStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.18 * S, 2.02 * S, 2.02 * S, 1.72 * S, 0.10 * S, { closed: true, crownY: 2.08 * S, chineY: 1.88 * S, bellyWidthRatio: 0.62 }) },
        { t: 0.42, profile: makeFuselageCockpitSection(0.42 * S, 1.98 * S, 1.98 * S, 1.56 * S, 0.26 * S, { closed: true, crownY: 2.10 * S, chineY: 1.76 * S, bellyWidthRatio: 0.72 }) },
        { t: 0.76, profile: makeFuselageCockpitSection(0.62 * S, 1.96 * S, 1.96 * S, 1.44 * S, 0.38 * S, { closed: true, crownY: 2.10 * S, chineY: 1.66 * S, bellyWidthRatio: 0.76 }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.70 * S, 1.95 * S, 1.95 * S, 1.38 * S, 0.42 * S, { closed: true, crownY: 2.10 * S, chineY: 1.60 * S, bellyWidthRatio: 0.78 }) }
    ];
    const tailConeGeo = makeLoftSurface(tailConePath, tailConeStations, { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    fuselagePivot.add(markNamedPart(makeMesh('fuselage_tailcone', tailConeGeo, matBody)));
    tailConeGeo.dispose();

    // Rear cargo bay recessed bulkhead & openable interior (aoOccluder = false)
    const cargoBay = makeMesh('cargo_bay_recess', makeRecessedPanel(L.bayHalfW * 2.16, 0.72 * S, 0.92 * S, 0.08 * S, 0.78 * S, 0.015 * S, { upAxis: '-z' }), matTrim);
    cargoBay.position.set(0, L.cargoFloorY + 0.34 * S, L.rampHingeZ + 0.44 * S);
    cargoBay.userData.aoOccluder = false;
    fuselagePivot.add(cargoBay);

    // Interior cargo floor & tactical supply crates visible when ramp lowers
    const bayFloor = makeMesh('cargo_bay_floor', makeRoundedBox(L.bayHalfW * 1.94, 0.05 * S, 0.96 * S, 0.01 * S, 1, 2.4), matDarkIron);
    bayFloor.position.set(0, L.cargoFloorY + 0.01 * S, L.rampHingeZ + 0.44 * S);
    fuselagePivot.add(bayFloor);

    const bayLight = makeMesh('cargo_bay_strip_light', makeRoundedBox(0.54 * S, 0.04 * S, 0.14 * S, 0.01 * S, 1, 2.6), matAccentLight, false);
    bayLight.position.set(0, L.cargoFloorY + 0.64 * S, L.rampHingeZ + 0.24 * S);
    fuselagePivot.add(bayLight);

    for (const sgn of [-1, 1]) {
        const crate = makeMesh(`cargo_crate_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.32 * S, 0.46 * S, 0.018 * S, 2, 2.4)), matCrate);
        crate.position.set(sgn * 0.24 * S, L.cargoFloorY + 0.19 * S, L.rampHingeZ + 0.46 * S);
        fuselagePivot.add(crate);
    }

    // ---- 2. Articulated Rear Cargo Ramp + Dual Telescoping Hydraulic Pistons ----
    const rampPivot = markNamedPart(mountPivotAtLocal('cargo_ramp_pivot', fuselagePivot, [0, L.cargoFloorY, L.rampHingeZ], {
        role: 'cargo_ramp', axes: ['x'], limitsDeg: { x: [-62, 26] }, defaultOpenRatio: openAmount
    }));
    const rampClosedRad = 0.42;
    const rampOpenRad = -0.52;
    const rampRotX = rampClosedRad + openAmount * (rampOpenRad - rampClosedRad);
    const rampHost = makeOffsetGroup(rampPivot, 'cargo_ramp_offset', { rot: [rampRotX, 0, 0] });

    const rampSlab = makeMesh('cargo_ramp_door', bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfW * 2.02, 0.095 * S, L.rampLen, 0.018 * S, 2, 2.5)), matBelly);
    rampSlab.position.set(0, -0.02 * S, -L.rampLen * 0.5);
    rampHost.add(rampSlab);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`ramp_guard_rail_${tag}`, makeRoundedBox(0.055 * S, 0.08 * S, L.rampLen * 0.88, 0.012 * S, 1, 2.5), matTrim);
        rail.position.set(sgn * (L.bayHalfW - 0.04 * S), 0.055 * S, -L.rampLen * 0.50);
        rampHost.add(rail);

        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            fuselagePivot,
            [sgn * (L.bayHalfW - 0.04 * S), L.cargoFloorY + 0.56 * S, L.rampHingeZ - 0.06 * S],
            rampHost,
            [sgn * (L.bayHalfW - 0.05 * S), 0.06 * S, -L.rampLen * 0.46],
            [0.024 * S, 0.014 * S],
            { cylinder: matDarkIron, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    // ---- 3. Armored Flight Deck, Glazed Windshield & Interior HUD ----
    const flightDeckFrame = makeMesh('flight_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.40 * S, 0.62 * S, 0.06 * S, 2, 2.4)), matTrim);
    flightDeckFrame.position.set(0, 1.72 * S, 1.98 * S);
    flightDeckFrame.rotation.x = 0.24;
    fuselagePivot.add(flightDeckFrame);

    const hudConsole = makeMesh('flight_deck_console', makeRoundedBox(0.86 * S, 0.16 * S, 0.26 * S, 0.02 * S, 1, 2.4), matTrim);
    hudConsole.position.set(0, 1.62 * S, 2.12 * S);
    fuselagePivot.add(hudConsole);
    mountSurfaceDecal('flight_hud_decal', hudConsole, matHudPanel, [0.76 * S, 0.12 * S], { face: '-z', surfaceOffset: 0.0045 });

    const frontGlass = makeMesh('cockpit_windshield', makeRoundedBox(1.02 * S, 0.28 * S, 0.12 * S, 0.03 * S, 2, 2.5), matGlass, false);
    frontGlass.position.set(0, 1.74 * S, 2.25 * S);
    frontGlass.rotation.x = -0.34;
    fuselagePivot.add(frontGlass);

    for (const xMullion of [-0.26 * S, 0, 0.26 * S]) {
        const mullion = makeMesh(`cockpit_mullion_${xMullion === 0 ? 'c' : (xMullion > 0 ? 'l' : 'r')}`, makeRoundedBox(0.036 * S, 0.30 * S, 0.05 * S, 0.008 * S, 1, 2.4), matTrim);
        mullion.position.set(xMullion, 1.75 * S, 2.29 * S);
        mullion.rotation.x = -0.34;
        fuselagePivot.add(mullion);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideGlass = makeMesh(`cockpit_side_glass_${tag}`, makeRoundedBox(0.08 * S, 0.24 * S, 0.44 * S, 0.02 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * 0.56 * S, 1.74 * S, 1.98 * S);
        sideGlass.rotation.y = sgn * 0.22;
        fuselagePivot.add(sideGlass);
    }

    // ---- 4. Belly Armor Sponsons, Fuselage Side Stripe & Portholes ----
    const bellySkid = makeMesh('fuselage_belly_plate', makeRoundedBox(L.fuseHalfW * 1.44, 0.10 * S, 3.20 * S, 0.025 * S, 2, 2.5), matBelly);
    bellySkid.position.set(0, L.bellyY + 0.03 * S, 0.16 * S);
    fuselagePivot.add(bellySkid);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`gear_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 2.04 * S, 0.11 * S, 2, 2.3)), matBody);
        sponson.position.set(sgn * L.sponsonX, L.bellyY + 0.28 * S, L.mainGearZ + 0.08 * S);
        fuselagePivot.add(sponson);

        const sponsonVent = makeMesh(`sponson_intake_${tag}`, makeRecessedPanel(0.24 * S, 0.26 * S, 0.08 * S, 0.024 * S, 0.04 * S, 0.008 * S), matTrim);
        sponsonVent.position.set(sgn * L.sponsonX, L.bellyY + 0.28 * S, L.mainGearZ + 1.09 * S);
        fuselagePivot.add(sponsonVent);

        const sideStripe = makeMesh(`fuselage_stripe_${tag}`, makeRoundedBox(0.03 * S, 0.11 * S, 2.65 * S, 0.008 * S, 1, 2.4), matStripe);
        sideStripe.position.set(sgn * (L.fuseHalfW + 0.006 * S), 1.48 * S, 0.02 * S);
        fuselagePivot.add(sideStripe);

        for (let i = 0; i < 3; i++) {
            const port = makeMesh(`cargo_porthole_${tag}_${i + 1}`, makeRoundedBox(0.04 * S, 0.14 * S, 0.18 * S, 0.03 * S, 1, 2.4), matGlass, false);
            port.position.set(sgn * (L.fuseHalfW + 0.008 * S), 1.66 * S, 0.85 * S - i * 0.68 * S);
            fuselagePivot.add(port);
        }
    }

    // ---- 5. High Wingbox, Swept Airfoil Wings, Ailerons & Wingtip Tanks ----
    const wingFairing = makeMesh('wing_root_fairing', bakeConvexEdgeHighlight(makeRoundedBox(L.fuseHalfW * 2.04, 0.34 * S, L.wingRootChord * 1.18, 0.09 * S, 2, 2.35)), matBody);
    wingFairing.position.set(0, L.wingY + 0.14 * S, L.wingZ);
    fuselagePivot.add(wingFairing);

    const dorsalHatch = makeMesh('dorsal_escape_hatch', makeRecessedPanel(0.52 * S, 0.06 * S, 0.52 * S, 0.04 * S, 0.025 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    dorsalHatch.position.set(0, L.crownY + 0.01 * S, 1.42 * S);
    fuselagePivot.add(dorsalHatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [sgn * 0.52 * S, L.wingY + 0.04 * S, L.wingZ + 0.04 * S],
            [sgn * (L.halfSpan * 0.48), L.wingY - 0.02 * S, L.wingZ - 0.06 * S],
            [sgn * L.halfSpan, L.wingY - 0.10 * S, L.wingZ - 0.24 * S]
        ];
        const wingStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: L.wingRootChord },
            { t: 0.5, profile: 'airfoil', thickness: 0.17 * S, chord: (L.wingRootChord + L.wingTipChord) * 0.54 },
            { t: 1.0, profile: 'airfoil', thickness: 0.10 * S, chord: L.wingTipChord }
        ];
        const wingGeo = makeLoftSurface(wingPts, wingStations, { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        // Wing top roundel stencil decal
        mountSurfaceDecal(`wing_roundel_${side}`, wingMesh, matWingRoundel, [0.96 * S, 0.48 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [sgn * (L.halfSpan * 0.12), 0.02 * S]
        });

        // Articulated outboard aileron
        const ailX = sgn * (L.halfSpan * 0.72);
        const ailZ = L.wingZ - 0.52 * S;
        const ailY = L.wingY - 0.06 * S;
        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'aileron', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const ailLen = L.halfSpan * 0.34;
        const ailBlade = makeMesh(`aileron_blade_${side}`, makeRoundedBox(ailLen, 0.055 * S, 0.22 * S, 0.012 * S, 1, 2.4), matBelly);
        ailBlade.position.set(0, 0, -0.10 * S);
        aileronPivot.add(ailBlade);
        makeStrutBetween(`aileron_hinge_${side}`, [ailX, ailY, ailZ + 0.12 * S], [ailX, ailY, ailZ - 0.02 * S], 0.024 * S, matSteel, { parent: fuselagePivot });

        // Wingtip fuel tank + aviation navigation light (Left +X = Red, Right -X = Green)
        const tankGeo = makeLatheProfile([
            [0, -0.58 * S], [0.06 * S, -0.46 * S], [0.11 * S, -0.22 * S],
            [0.11 * S, 0.26 * S], [0.07 * S, 0.48 * S], [0, 0.58 * S]
        ], 12);
        tankGeo.rotateX(Math.PI * 0.5);
        const tipTank = makeMesh(`wingtip_tank_${side}`, tankGeo, matBelly);
        tipTank.position.set(sgn * (L.halfSpan + 0.05 * S), L.wingY - 0.11 * S, L.wingZ - 0.22 * S);
        fuselagePivot.add(tipTank);
        tankGeo.dispose();

        const navLight = makeMesh(`nav_light_${side}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.12 * S, 0.02 * S, 1, 2.5), side === 'l' ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (L.halfSpan + 0.14 * S), L.wingY - 0.10 * S, L.wingZ - 0.06 * S);
        fuselagePivot.add(navLight);

        // Twin-prop config mounts tactical underwing supply pods at outboard stations
        if (!isQuad) {
            const podX = sgn * L.outEngineX;
            const podY = L.wingY - 0.34 * S;
            const podZ = L.wingZ - 0.04 * S;
            makeStrutBetween(`drop_pod_pylon_${side}`, [podX, L.wingY - 0.06 * S, podZ], [podX, podY + 0.12 * S, podZ], [0.04 * S, 0.035 * S], matTrim, { parent: fuselagePivot });
            const podGeo = makeLatheProfile([
                [0, -0.52 * S], [0.11 * S, -0.38 * S], [0.14 * S, 0.0], [0.12 * S, 0.36 * S], [0, 0.52 * S]
            ], 12);
            podGeo.rotateX(Math.PI * 0.5);
            const podMesh = makeMesh(`tactical_drop_pod_${side}`, podGeo, matStripe);
            podMesh.position.set(podX, podY, podZ);
            fuselagePivot.add(podMesh);
            podGeo.dispose();
        }
    }

    // ---- 6. Turboprop Engine Nacelles & 4-Blade Spinning Propellers ----
    const engineStations = isQuad
        ? [['in', L.inEngineX, L.wingZ + 0.42 * S, L.wingY - 0.14 * S], ['out', L.outEngineX, L.wingZ + 0.24 * S, L.wingY - 0.19 * S]]
        : [['in', L.inEngineX, L.wingZ + 0.42 * S, L.wingY - 0.14 * S]];

    const nacGeo = makeLatheProfile([
        [0, -0.78 * S], [0.11 * S, -0.66 * S], [L.rNacelle * 0.86, -0.32 * S],
        [L.rNacelle, 0.16 * S], [L.rNacelle * 0.88, 0.58 * S], [0.15 * S, 0.68 * S], [0, 0.70 * S]
    ], 14);
    nacGeo.rotateX(Math.PI * 0.5);

    const spinGeo = makeLatheProfile([
        [0, 0], [L.rSpinner, 0.02 * S], [L.rSpinner * 0.78, 0.16 * S], [0.04 * S, 0.28 * S], [0, 0.31 * S]
    ], 12);
    spinGeo.rotateX(Math.PI * 0.5);

    let thrusterIdx = 0;
    for (const [slotTag, engX, engZ, engY] of engineStations) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const px = sgn * engX;
            const nac = makeMesh(`engine_nacelle_${slotTag}_${side}`, nacGeo, matBody);
            nac.position.set(px, engY, engZ);
            fuselagePivot.add(nac);

            const scoop = makeMesh(`engine_scoop_${slotTag}_${side}`, makeRecessedPanel(0.20 * S, 0.15 * S, 0.12 * S, 0.02 * S, 0.05 * S, 0.008 * S), matTrim);
            scoop.position.set(px, engY - L.rNacelle * 0.84, engZ + 0.46 * S);
            fuselagePivot.add(scoop);

            const exhaust = makeMesh(`engine_exhaust_${slotTag}_${side}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.24 * S, 0.02 * S, 1, 2.4), matDarkIron);
            exhaust.position.set(px, engY - 0.02 * S, engZ - 0.74 * S);
            fuselagePivot.add(exhaust);

            makeStrutBetween(`engine_pylon_${slotTag}_${side}`, [px, engY + 0.14 * S, engZ - 0.12 * S], [px, L.wingY - 0.02 * S, engZ - 0.22 * S], 0.08 * S, matTrim, { parent: fuselagePivot });

            const propPivot = markNamedPart(mountPivotAtLocal(`prop_${slotTag}_${side}_pivot`, fuselagePivot, [px, engY, engZ + 0.69 * S], {
                role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 180, spinAxis: 'z' }
            }));
            propPivot.add(makeMesh(`prop_spinner_${slotTag}_${side}`, spinGeo, matTrim));

            for (let b = 0; b < 4; b++) {
                const bladeGroup = makeGroup(`prop_blade_grp_${slotTag}_${side}_${b}`);
                bladeGroup.rotation.z = (b * Math.PI) / 2;
                const blade = makeMesh(`prop_blade_${slotTag}_${side}_${b}`, makeRoundedBox(0.085 * S, L.propR, 0.024 * S, 0.008 * S, 1, 2.5), matDarkIron);
                blade.position.set(0, L.propR * 0.52 + 0.04 * S, 0.06 * S);
                blade.rotation.y = 0.28;
                const tip = makeMesh(`prop_tip_${slotTag}_${side}_${b}`, makeRoundedBox(0.088 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5), matPropTip);
                tip.position.set(0, L.propR * 0.96 + 0.04 * S, 0.06 * S);
                tip.rotation.y = 0.28;
                bladeGroup.add(blade, tip);
                propPivot.add(bladeGroup);
            }

            thrusterIdx += 1;
            addSocket(`thruster_fx_${thrusterIdx}`, fuselagePivot, [px, engY - 0.02 * S, engZ - 0.88 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        }
    }
    nacGeo.dispose();
    spinGeo.dispose();

    // ---- 7. Empennage: Swept Vertical Tail Fin, Rudder & Horizontal Stabilizers ----
    const finPts = [
        [0, 1.98 * S, L.tailBaseZ + 0.22 * S],
        [0, 2.86 * S, L.tailBaseZ - 0.26 * S],
        [0, L.tailTipY, L.tailBaseZ - 0.64 * S]
    ];
    const finStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: 1.56 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.17 * S, chord: 1.08 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.66 * S }
    ];
    const finGeo = makeLoftSurface(finPts, finStations, { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const finMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    // Tail squadron markings sized cleanly within local fin chord
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`tail_code_${face === '+x' ? 'l' : 'r'}`, finMesh, matTailCode, [0.54 * S, 0.27 * S], {
            face, surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.16 * S]
        });
    }

    // Tail beacon light on vertical fin tip
    const tailBeacon = makeMesh('tail_beacon_light', makeRoundedBox(0.08 * S, 0.10 * S, 0.16 * S, 0.025 * S, 1, 2.5), matNavRed, false);
    tailBeacon.position.set(0, L.tailTipY + 0.04 * S, L.tailBaseZ - 0.56 * S);
    fuselagePivot.add(tailBeacon);

    // Swept rudder aligned with trailing edge via makeOffsetGroup
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 2.86 * S, L.tailBaseZ - 0.78 * S], {
        role: 'rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderHost = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [0.22, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.075 * S, 1.38 * S, 0.28 * S, 0.015 * S, 1, 2.4), matStripe);
    rudderBlade.position.set(0, 0, -0.12 * S);
    rudderHost.add(rudderBlade);

    // Horizontal stabilizers + articulated elevators
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabPts = [
            [sgn * 0.26 * S, L.hStabY, L.hStabZ + 0.08 * S],
            [sgn * (L.hStabSpan * 0.5), L.hStabY + 0.04 * S, L.hStabZ - 0.26 * S]
        ];
        const hStabGeo = makeLoftSurface(hStabPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.84 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.44 * S }
        ], { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`h_stabilizer_${side}`, hStabGeo, matBody));
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * (L.hStabSpan * 0.28), L.hStabY + 0.02 * S, L.hStabZ - 0.38 * S], {
            role: 'elevator', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const elevBlade = makeMesh(`elevator_blade_${side}`, makeRoundedBox(L.hStabSpan * 0.36, 0.048 * S, 0.20 * S, 0.01 * S, 1, 2.4), matBelly);
        elevBlade.position.set(0, 0, -0.09 * S);
        elevPivot.add(elevBlade);
    }

    // ---- 8. Hero Asymmetry: Dorsal SATCOM Dome, Refueling Probe & Landing Spotlights ----
    const satcomGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.01 * S], [0.21 * S, 0.07 * S], [0.14 * S, 0.13 * S], [0, 0.15 * S]
    ], 14, [1.0, 1.0, 1.45]);
    const satcomDome = makeMesh('dorsal_satcom_dome', satcomGeo, matBelly);
    satcomDome.position.set(-0.22 * S, L.crownY - 0.03 * S, 1.04 * S);
    fuselagePivot.add(satcomDome);
    satcomGeo.dispose();

    const probeCurve = makeTaperedTube([
        [0.28 * S, 1.94 * S, 1.62 * S],
        [0.34 * S, 1.96 * S, 2.28 * S],
        [0.34 * S, 1.90 * S, 2.84 * S]
    ], [0.038 * S, 0.030 * S, 0.018 * S], 10, 8);
    fuselagePivot.add(makeMesh('refueling_probe', probeCurve, matSteel));
    probeCurve.dispose();

    const dorsalAntenna = makeMesh('dorsal_blade_antenna', makeRoundedBox(0.03 * S, 0.30 * S, 0.20 * S, 0.008 * S, 1, 2.4), matTrim);
    dorsalAntenna.position.set(0, L.crownY + 0.12 * S, -0.86 * S);
    dorsalAntenna.rotation.x = -0.26;
    fuselagePivot.add(dorsalAntenna);

    for (const sgn of [-1, 1]) {
        const spot = makeMesh(`landing_light_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.06 * S, 0.018 * S, 1, 2.6), matAccentLight, false);
        spot.position.set(sgn * (L.sponsonX + 0.02 * S), L.bellyY + 0.16 * S, L.mainGearZ + 1.02 * S);
        fuselagePivot.add(spot);
    }

    // ---- 9. Tricycle Landing Gear (Fork/Axle Bridges, Zero Strut-Tire Clipping) ----
    const noseGearPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.08 * S, L.noseGearZ], {
        role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [0, 88] }
    }));
    const noseDropY = -(L.bellyY + 0.08 * S - L.rNoseWheel);
    makeStrutBetween('nose_oleo_strut', [0, 0.04 * S, 0], [0, noseDropY + 0.10 * S, 0], 0.042 * S, matChrome, { parent: noseGearPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.34 * S], [0, noseDropY * 0.56, 0], 0.028 * S, matDarkIron, { parent: noseGearPivot });
    makeStrutBetween('nose_axle_fork_l', [0, noseDropY + 0.12 * S, 0], [0.13 * S, noseDropY, 0], 0.024 * S, matSteel, { parent: noseGearPivot });
    makeStrutBetween('nose_axle_fork_r', [0, noseDropY + 0.12 * S, 0], [-0.13 * S, noseDropY, 0], 0.024 * S, matSteel, { parent: noseGearPivot });
    makeStrutBetween('nose_wheel_axle', [-0.15 * S, noseDropY, 0], [0.15 * S, noseDropY, 0], 0.028 * S, matSteel, { parent: noseGearPivot });

    const noseWheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', noseGearPivot, [0, noseDropY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const sgn of [-1, 1]) {
        const nwHost = makeGroup(`nose_tire_offset_${sgn > 0 ? 'l' : 'r'}`);
        nwHost.position.set(sgn * 0.11 * S, 0, 0);
        noseWheelPivot.add(nwHost);
        buildVehicleWheel(`wheel_nose_${sgn > 0 ? 'l' : 'r'}`, nwHost, {
            scale: S, wheelR: L.rNoseWheel, tireW: L.tireWNose, side: sgn > 0 ? 'l' : 'r', spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.sponsonX, L.bellyY + 0.12 * S, L.mainGearZ], {
            role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [-85, 0] }
        }));
        const mainDropY = -(L.bellyY + 0.12 * S - L.rMainWheel);
        makeStrutBetween(`main_oleo_f_${side}`, [0, 0.06 * S, 0.28 * S], [0, mainDropY + 0.04 * S, 0.30 * S], 0.048 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`main_oleo_r_${side}`, [0, 0.06 * S, -0.28 * S], [0, mainDropY + 0.04 * S, -0.30 * S], 0.048 * S, matChrome, { parent: gPivot });
        makeStrutBetween(`main_bogie_beam_${side}`, [0, mainDropY, -0.34 * S], [0, mainDropY, 0.34 * S], 0.042 * S, matDarkIron, { parent: gPivot });

        for (const [posTag, zOff] of [['f', 0.32 * S], ['r', -0.32 * S]]) {
            const axleOutX = sgn * 0.15 * S;
            makeStrutBetween(`main_axle_${posTag}_${side}`, [0, mainDropY, zOff], [axleOutX, mainDropY, zOff], 0.036 * S, matSteel, { parent: gPivot });
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_${posTag}_pivot`, gPivot, [axleOutX, mainDropY, zOff], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_main_${posTag}_${side}`, wPivot, {
                scale: S, wheelR: L.rMainWheel, tireW: L.tireWMain, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', fuselagePivot, [0.22 * S, 1.56 * S, 1.84 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.cargoFloorY + 0.05 * S, L.rampHingeZ + 0.45 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', fuselagePivot, [0, L.cargoFloorY + 0.05 * S, L.rampHingeZ - 0.45 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(fuseMesh, { name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.52, L.wingY - 0.03 * S, L.wingZ - 0.08 * S],
        halfExtents: [L.halfSpan * 0.48, 0.16 * S, L.wingRootChord * 0.44],
        rot: [0, 0.08, -0.03], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.52, L.wingY - 0.03 * S, L.wingZ - 0.08 * S],
        halfExtents: [L.halfSpan * 0.48, 0.16 * S, L.wingRootChord * 0.44],
        rot: [0, -0.08, 0.03], layer: 'vehicle'
    });
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, 2.86 * S, L.tailBaseZ - 0.24 * S],
        halfExtents: [0.16 * S, 0.90 * S, 0.68 * S],
        rot: [0, 0, 0], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rMainWheel.toFixed(4))
        }
    });
}