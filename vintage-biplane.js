// Asset: vintage_biplane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Fuselage + Open Cockpit + Double Wings
export const meta = {
    id: 'vintage_biplane',
    name: 'Vintage Stunt Biplane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'spinning_propeller'],
    sceneTags: ['aircraft', 'biplane', 'vintage', 'aviation', 'stunt', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_baron', options: ['crimson_baron', 'sunburst_barnstormer', 'royal_aeroclub'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        hasAerobaticRig: { type: 'boolean', group: 'structure', default: true },
        controlDeflect: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Baron', values: { colorway: 'crimson_baron', accentColor: '', wingSpan: 6.4, hasAerobaticRig: true, controlDeflect: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trainer', values: { colorway: 'royal_aeroclub', accentColor: '', wingSpan: 5.6, hasAerobaticRig: false, controlDeflect: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Barnstormer', values: { colorway: 'sunburst_barnstormer', accentColor: '', wingSpan: 7.4, hasAerobaticRig: true, controlDeflect: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Mail Flyer', values: { colorway: 'royal_aeroclub', accentColor: '#FF9E2C', wingSpan: 6.4, hasAerobaticRig: true, controlDeflect: -0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Stunt Racer', values: { colorway: 'sunburst_barnstormer', accentColor: '#00E5FF', wingSpan: 6.8, hasAerobaticRig: false, controlDeflect: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_control_tower', 'vintage_hangar_bay', 'aerodrome_fuel_truck', 'aviator_pilot_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleWheel,
        makeLoftSurface, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_baron', 'sunburst_barnstormer', 'royal_aeroclub'], 'crimson_baron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRaw = clamp(options.wingSpan, 5.6, 7.4, 6.4);
    const hasAerobaticRig = options.hasAerobaticRig !== undefined ? Boolean(options.hasAerobaticRig) : true;
    const controlDeflect = clamp(options.controlDeflect, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanRaw, hasAerobaticRig, controlDeflect, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_baron: { body: '#C93B4B', wing: '#B83242', stripe: '#FFF6E5', trim: '#2E333B', brass: '#D4A24C', leather: '#5A3A22', wood: '#8B5A2B', light: '#FF9E2C', code: 'BARON-07' },
        sunburst_barnstormer: { body: '#E5A93B', wing: '#D99426', stripe: '#222831', trim: '#2A3038', brass: '#C99842', leather: '#4E301B', wood: '#7D4F25', light: '#00E5FF', code: 'STUNT-42' },
        royal_aeroclub: { body: '#2F6FD6', wing: '#EEF5FB', stripe: '#D4A24C', trim: '#232832', brass: '#D4A24C', leather: '#5A3A22', wood: '#9C6B3F', light: '#FF9E2C', code: 'AERO-19' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_baron;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wingSpan: wingSpanRaw * S,
        halfSpan: wingSpanRaw * 0.5 * S,
        lowerSpan: wingSpanRaw * 0.88 * S,
        lowerHalfSpan: wingSpanRaw * 0.44 * S,
        wingChord: 1.04 * S,
        upperChord: 1.10 * S,
        fuselageHalfW: 0.45 * S,
        bellyY: 0.78 * S,
        beltlineY: 1.44 * S,
        cockpitFloorY: 0.88 * S,
        cockpitW: 0.62 * S,
        cockpitRearZ: -0.78 * S,
        cockpitFrontZ: 0.24 * S,
        noseTipZ: 2.18 * S,
        tailTipZ: -2.68 * S,
        noseY: 1.14 * S,
        propZ: 2.34 * S,
        rCowl: 0.42 * S,
        rSpinner: 0.14 * S,
        lowerWingY: 0.88 * S,
        lowerWingZ: 0.54 * S,
        upperWingY: 2.06 * S,
        upperWingZ: 0.78 * S,
        strutX: wingSpanRaw * 0.30 * S,
        aileronSpan: wingSpanRaw * 0.16 * S,
        aileronX: wingSpanRaw * 0.38 * S,
        tailY: 1.26 * S,
        tailZ: -2.18 * S,
        tailSpan: 2.24 * S,
        tailChord: 0.72 * S,
        elevHingeZ: -2.42 * S,
        finTopY: 2.22 * S,
        rudderHingeZ: -2.46 * S,
        rWheel: 0.34 * S,
        tireW: 0.18 * S,
        gearHalfW: 0.86 * S,
        gearZ: 0.96 * S,
        rTailWheel: 0.14 * S,
        tailWheelZ: -2.30 * S
    });

    const matBody = makeMat('mat_biplane_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.55,
        weathering: roleProfile.weatheringPreset
    });
    const matWing = makeMat('mat_biplane_wing', 'primary_surface', {
        color: pal.wing, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold',
        weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_biplane_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.42, metalness: 0.06
    });
    const matTrim = makeMat('mat_biplane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.12, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_biplane_steel', 'metal_hardware', {
        color: '#9AA6B4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_biplane_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_biplane_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_biplane_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.56, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_biplane_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matTire = makeMat('mat_biplane_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_biplane_rim', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_biplane_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_biplane_caliper', 'primary_surface', {
        color: pal.brass, roughness: 0.28, metalness: 0.30, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_biplane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLamp = makeMat('mat_biplane_lamp', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_biplane_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_biplane_nav_green', 'emissive_core', {
        color: '#28E070', roughness: 0.14, metalness: 0.05,
        emissive: '#28E070', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#28E070', dayEmissiveIntensity: 0.25,
        nightEmissive: '#28E070', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matRoundel = makeCanvasDecal('decal_biplane_roundel', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.48;
        ctx.fillStyle = '#244A8F';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(30,35,44,0.35)';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.96, 0, Math.PI * 2); ctx.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.45 });

    const matFuselageStripe = makeCanvasDecal('decal_biplane_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.04, h * 0.34, w * 0.92, h * 0.26);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(w * 0.04, h * 0.28, w * 0.92, h * 0.05);
        ctx.fillRect(w * 0.04, h * 0.62, w * 0.92, h * 0.05);
        ctx.fillStyle = '#1E242E';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.47, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.42 });

    const matTailMark = makeCanvasDecal('decal_biplane_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#244A8F';
        ctx.fillRect(w * 0.14, h * 0.14, w * 0.24, h * 0.72);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(w * 0.38, h * 0.14, w * 0.24, h * 0.72);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.62, h * 0.14, w * 0.24, h * 0.72);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.03;
        ctx.strokeRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
    }, { width: 256, height: 256, roughness: 0.44 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_baron;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_biplane_body) matByName.mat_biplane_body.color.set(p.body);
        if (matByName.mat_biplane_wing) matByName.mat_biplane_wing.color.set(p.wing);
        if (matByName.mat_biplane_stripe) matByName.mat_biplane_stripe.color.set(p.stripe);
        if (matByName.mat_biplane_brass) matByName.mat_biplane_brass.color.set(p.brass);
        if (matByName.mat_biplane_caliper) matByName.mat_biplane_caliper.color.set(p.brass);
        if (matByName.mat_biplane_lamp) {
            matByName.mat_biplane_lamp.color.set(lx);
            setDayEmissive(matByName.mat_biplane_lamp, lx, 0.28);
            setNightEmissive(matByName.mat_biplane_lamp, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-15, 15] }
    }));

    const sTailTip = makeFuselageCockpitSection(0.08 * S, 1.32 * S, 1.32 * S, 1.06 * S, 0.05 * S, { closed: true, crownY: 1.36 * S });
    const sTailMid = makeFuselageCockpitSection(0.20 * S, 1.36 * S, 1.36 * S, 0.96 * S, 0.14 * S, { closed: true, crownY: 1.42 * S });
    const sAftBulk = makeFuselageCockpitSection(0.41 * S, L.beltlineY, L.beltlineY, 0.80 * S, 0.30 * S, { closed: true, crownY: L.beltlineY + 0.08 * S });
    const sCockpitRear = makeFuselageCockpitSection(L.fuselageHalfW, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitW * 0.5, { chineY: 1.08 * S, sillWidth: 0.12 * S });
    const sCockpitFwd = makeFuselageCockpitSection(L.fuselageHalfW * 1.02, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitW * 0.5, { chineY: 1.08 * S, sillWidth: 0.12 * S });
    const sFwdBulk = makeFuselageCockpitSection(L.fuselageHalfW * 1.02, L.beltlineY, L.beltlineY, L.bellyY, 0.31 * S, { closed: true, crownY: L.beltlineY + 0.10 * S });
    const sEngineMid = makeFuselageCockpitSection(0.44 * S, 1.44 * S, 1.44 * S, 0.80 * S, 0.30 * S, { closed: true, crownY: 1.54 * S });
    const sNoseFront = makeFuselageCockpitSection(0.39 * S, 1.40 * S, 1.40 * S, 0.86 * S, 0.26 * S, { closed: true, crownY: 1.48 * S });

    const fusePath = [
        [0, 0, L.tailTipZ],
        [0, 0, -1.70 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 1.25 * S],
        [0, 0, L.noseTipZ - 0.22 * S]
    ];
    const fuseStations = [
        { t: 0.00, profile: sTailTip },
        { t: 0.21, profile: sTailMid },
        { t: 0.39, profile: sAftBulk },
        { t: 0.41, profile: sCockpitRear },
        { t: 0.62, profile: sCockpitFwd },
        { t: 0.64, profile: sFwdBulk },
        { t: 0.84, profile: sEngineMid },
        { t: 1.00, profile: sNoseFront }
    ];
    const fuseGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: lodSeg(28, 16), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('biplane_fuselage', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    const cockpit = buildAircraftCockpit('biplane_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: 0.50 * S, seatZ: -0.34 * S, stickSide: 'center', hudColor: lightHex
    }, { trim: matTrim, interior: matLeather, seat: matLeather, accent: matBrass, glass: matGlass, body: matBody });

    const coamingPts = [];
    const coamingSegs = 14;
    for (let i = 0; i <= coamingSegs; i++) {
        const a = (i / coamingSegs) * Math.PI * 2;
        const cx = Math.sin(a) * (L.cockpitW * 0.54);
        const cz = (L.cockpitFrontZ + L.cockpitRearZ) * 0.5 + Math.cos(a) * ((L.cockpitFrontZ - L.cockpitRearZ) * 0.52);
        coamingPts.push([cx, L.beltlineY + 0.03 * S, cz]);
    }
    const coamingGeo = makeTaperedTube(coamingPts, 0.042 * S, lodSeg(24, 14), 8, { closed: true });
    fuselagePivot.add(makeMesh('cockpit_leather_coaming', coamingGeo, matLeather));
    coamingGeo.dispose();

    const headrestGeo = makeLoftSurface(
        [[0, L.beltlineY + 0.14 * S, L.cockpitRearZ - 0.04 * S], [0, L.beltlineY + 0.06 * S, L.cockpitRearZ - 0.62 * S]],
        [{ t: 0, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.16 * S }, { t: 1, profile: 'd_trim', scaleX: 0.05 * S, scaleY: 0.05 * S }],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('pilot_headrest_fairing', headrestGeo, matLeather));
    headrestGeo.dispose();

    const wsFrame = makeMesh('windscreen_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.032 * S, 0.012 * S, 2, 2.4)), matBrass);
    wsFrame.position.set(0, L.beltlineY + 0.14 * S, L.cockpitFrontZ + 0.06 * S);
    wsFrame.rotation.x = -0.46;
    const wsGlass = makeMesh('windscreen_glass', makeRoundedBox(0.40 * S, 0.19 * S, 0.016 * S, 0.008 * S, 1, 2.4), matGlass, false);
    wsGlass.position.set(0, L.beltlineY + 0.145 * S, L.cockpitFrontZ + 0.072 * S);
    wsGlass.rotation.x = -0.46;
    fuselagePivot.add(wsFrame, wsGlass);

    const cowlGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rCowl * 0.96, -0.24 * S], [L.rCowl * 1.04, -0.10 * S],
        [L.rCowl * 1.02, 0.14 * S], [L.rCowl * 0.88, 0.24 * S], [L.rCowl * 0.68, 0.24 * S],
        [L.rCowl * 0.64, 0.06 * S], [0, 0.04 * S]
    ], lodSeg(24, 16));
    cowlGeo.rotateX(Math.PI * 0.5);
    const cowlMesh = markNamedPart(makeMesh('radial_engine_cowling', cowlGeo, matSteel));
    cowlMesh.position.set(0, L.noseY, L.noseTipZ - 0.08 * S);
    fuselagePivot.add(cowlMesh);
    cowlGeo.dispose();

    const cowlBandGeo = new THREE.TorusGeometry(L.rCowl * 1.03, 0.024 * S, 8, lodSeg(24, 16));
    const cowlBand = makeMesh('cowling_brass_band', cowlBandGeo, matBrass);
    cowlBand.position.set(0, L.noseY, L.noseTipZ - 0.18 * S);
    fuselagePivot.add(cowlBand);
    cowlBandGeo.dispose();

    const cylGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.068 * S, 0.06 * S], [0.052 * S, 0.10 * S],
        [0.072 * S, 0.16 * S], [0.055 * S, 0.20 * S], [0.062 * S, 0.28 * S], [0, 0.30 * S]
    ], 8);
    for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2;
        const cyl = makeMesh(`radial_cylinder_${i + 1}`, cylGeo, matDarkMetal);
        cyl.position.set(Math.sin(ang) * 0.08 * S, L.noseY + Math.cos(ang) * 0.08 * S, L.noseTipZ + 0.02 * S);
        cyl.rotation.z = -ang;
        fuselagePivot.add(cyl);
    }
    cylGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhGeo = makeTaperedTube([
            [sgn * 0.36 * S, L.noseY - 0.14 * S, L.noseTipZ - 0.18 * S],
            [sgn * 0.48 * S, L.noseY - 0.16 * S, 1.32 * S],
            [sgn * 0.49 * S, L.noseY - 0.18 * S, 0.42 * S]
        ], [0.034 * S, 0.036 * S, 0.030 * S], 12, 8);
        fuselagePivot.add(makeMesh(`exhaust_manifold_${tag}`, exhGeo, matDarkMetal));
        exhGeo.dispose();
    }

    const propellerPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.noseY, L.propZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 180, spinAxis: 'z' }
    }));
    const spinnerGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rSpinner, -0.08 * S], [L.rSpinner * 0.94, 0.04 * S],
        [L.rSpinner * 0.56, 0.18 * S], [0, 0.26 * S]
    ], lodSeg(16, 12));
    spinnerGeo.rotateX(Math.PI * 0.5);
    propellerPivot.add(makeMesh('propeller_spinner', spinnerGeo, matBrass));
    spinnerGeo.dispose();

    const bladeLen = 0.92 * S;
    const bladeGeo = makeLoftSurface(
        [[0, 0.06 * S, 0], [0, bladeLen * 0.48, 0], [0, bladeLen * 0.85, 0], [0, bladeLen, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.045 * S, chord: 0.09 * S, twistDeg: 28 },
            { t: 0.48, profile: 'airfoil', thickness: 0.032 * S, chord: 0.18 * S, twistDeg: 18 },
            { t: 0.85, profile: 'airfoil', thickness: 0.020 * S, chord: 0.14 * S, twistDeg: 12 },
            { t: 1.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.05 * S, twistDeg: 8 }
        ],
        { tubularSeg: 12, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    for (let i = 0; i < 2; i++) {
        const blade = makeMesh(`propeller_blade_${i + 1}`, bladeGeo, matWood);
        blade.rotation.z = i * Math.PI + 0.35;
        propellerPivot.add(blade);
    }
    bladeGeo.dispose();

    const upperWingGeo = makeLoftSurface(
        [
            [-L.halfSpan, L.upperWingY + 0.04 * S, L.upperWingZ - 0.06 * S],
            [-L.halfSpan * 0.82, L.upperWingY + 0.03 * S, L.upperWingZ],
            [0, L.upperWingY, L.upperWingZ + 0.04 * S],
            [L.halfSpan * 0.82, L.upperWingY + 0.03 * S, L.upperWingZ],
            [L.halfSpan, L.upperWingY + 0.04 * S, L.upperWingZ - 0.06 * S]
        ],
        [
            { t: 0.00, profile: 'airfoil', thickness: 0.045 * S, chord: L.upperChord * 0.56 },
            { t: 0.10, profile: 'airfoil', thickness: 0.135 * S, chord: L.upperChord },
            { t: 0.50, profile: 'airfoil', thickness: 0.145 * S, chord: L.upperChord * 1.04 },
            { t: 0.90, profile: 'airfoil', thickness: 0.135 * S, chord: L.upperChord },
            { t: 1.00, profile: 'airfoil', thickness: 0.045 * S, chord: L.upperChord * 0.56 }
        ],
        { tubularSeg: lodSeg(26, 16), radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const upperWingMesh = markNamedPart(makeMesh('upper_wing_main', upperWingGeo, matWing));
    fuselagePivot.add(upperWingMesh);
    upperWingGeo.dispose();

    const fuelTank = makeMesh('upper_wing_gravity_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.12 * S, 0.72 * S, 0.03 * S, 2, 2.4)), matBody);
    fuelTank.position.set(0, L.upperWingY + 0.045 * S, L.upperWingZ + 0.02 * S);
    fuselagePivot.add(fuelTank);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lowGeo = makeLoftSurface(
            [
                [sgn * 0.28 * S, L.lowerWingY, L.lowerWingZ],
                [sgn * L.lowerHalfSpan * 0.84, L.lowerWingY + 0.07 * S, L.lowerWingZ - 0.02 * S],
                [sgn * L.lowerHalfSpan, L.lowerWingY + 0.09 * S, L.lowerWingZ - 0.07 * S]
            ],
            [
                { t: 0.00, profile: 'airfoil', thickness: 0.13 * S, chord: L.wingChord },
                { t: 0.84, profile: 'airfoil', thickness: 0.12 * S, chord: L.wingChord * 0.94 },
                { t: 1.00, profile: 'airfoil', thickness: 0.04 * S, chord: L.wingChord * 0.52 }
            ],
            { tubularSeg: lodSeg(14, 10), radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(markNamedPart(makeMesh(`lower_wing_${side}`, lowGeo, matWing)));
        lowGeo.dispose();

        makeStrutBetween(`cabane_strut_fwd_${side}`, [sgn * 0.34 * S, L.beltlineY - 0.04 * S, 1.02 * S], [sgn * 0.44 * S, L.upperWingY, L.upperWingZ + 0.26 * S], 0.024 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`cabane_strut_aft_${side}`, [sgn * 0.34 * S, L.beltlineY - 0.04 * S, 0.36 * S], [sgn * 0.44 * S, L.upperWingY, L.upperWingZ - 0.26 * S], 0.024 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });

        const sLowY = L.lowerWingY + 0.05 * S;
        const sUpY = L.upperWingY + 0.02 * S;
        makeStrutBetween(`interplane_strut_fwd_${side}`, [sgn * L.strutX, sLowY, L.lowerWingZ + 0.24 * S], [sgn * L.strutX, sUpY, L.upperWingZ + 0.24 * S], 0.028 * S, matWood, { embed: 0.035 * S, parent: fuselagePivot });
        makeStrutBetween(`interplane_strut_aft_${side}`, [sgn * L.strutX, sLowY, L.lowerWingZ - 0.24 * S], [sgn * L.strutX, sUpY, L.upperWingZ - 0.24 * S], 0.028 * S, matWood, { embed: 0.035 * S, parent: fuselagePivot });
        makeStrutBetween(`interplane_strut_diag_${side}`, [sgn * L.strutX, sLowY, L.lowerWingZ + 0.22 * S], [sgn * L.strutX, sUpY, L.upperWingZ - 0.22 * S], 0.018 * S, matWood, { embed: 0.03 * S, parent: fuselagePivot });

        makeStrutBetween(`flying_wire_a_${side}`, [sgn * 0.42 * S, L.lowerWingY + 0.02 * S, L.lowerWingZ + 0.20 * S], [sgn * L.strutX, sUpY - 0.02 * S, L.upperWingZ + 0.20 * S], 0.008 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot });
        makeStrutBetween(`flying_wire_b_${side}`, [sgn * 0.42 * S, L.upperWingY - 0.02 * S, L.upperWingZ + 0.20 * S], [sgn * L.strutX, sLowY + 0.02 * S, L.lowerWingZ + 0.20 * S], 0.008 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot });

        const aileronPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [sgn * L.aileronX, L.upperWingY + 0.025 * S, L.upperWingZ - L.upperChord * 0.44], {
            role: 'wing_aileron', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const aileronOff = makeOffsetGroup(aileronPivot, `aileron_${side}_offset`, { rot: [sgn * controlDeflect * 0.32, 0, 0] });
        const ailMesh = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.aileronSpan, 0.036 * S, 0.20 * S, 0.010 * S, 2, 2.4)), matStripe);
        ailMesh.position.set(0, 0, -0.09 * S);
        aileronOff.add(ailMesh);

        const navMat = side === 'l' ? matNavRed : matNavGreen;
        const navPod = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.065 * S, 0.045 * S, 0.095 * S, 0.016 * S, 1, 2.4), navMat, false);
        navPod.position.set(sgn * (L.halfSpan - 0.02 * S), L.upperWingY + 0.045 * S, L.upperWingZ + 0.06 * S);
        fuselagePivot.add(navPod);
    }

    const pitotTube = makeStrutBetween('asymmetric_pitot_tube', [L.strutX + 0.02 * S, 1.54 * S, L.upperWingZ + 0.16 * S], [L.strutX + 0.02 * S, 1.54 * S, L.upperWingZ + 0.56 * S], 0.011 * S, matBrass, { embed: 0.02 * S, parent: fuselagePivot });
    const stepStirrup = makeMesh('asymmetric_boarding_step', makeRoundedBox(0.14 * S, 0.028 * S, 0.12 * S, 0.008 * S, 1, 2.2), matDarkMetal);
    stepStirrup.position.set(L.fuselageHalfW + 0.04 * S, 0.72 * S, -0.44 * S);
    fuselagePivot.add(pitotTube, stepStirrup);
    makeStrutBetween('boarding_step_arm', [L.fuselageHalfW - 0.02 * S, 0.84 * S, -0.44 * S], [L.fuselageHalfW + 0.08 * S, 0.72 * S, -0.44 * S], 0.014 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });

    const lampBezel = makeMesh('landing_lamp_bezel', makeRoundedBox(0.14 * S, 0.12 * S, 0.10 * S, 0.025 * S, 2, 2.4), matBrass);
    lampBezel.position.set(1.18 * S, L.lowerWingY + 0.01 * S, L.lowerWingZ + L.wingChord * 0.48);
    const lampLens = makeMesh('landing_lamp_lens', makeRoundedBox(0.095 * S, 0.080 * S, 0.03 * S, 0.016 * S, 1, 2.4), matLamp, false);
    lampLens.position.set(1.18 * S, L.lowerWingY + 0.01 * S, L.lowerWingZ + L.wingChord * 0.52);
    fuselagePivot.add(lampBezel, lampLens);

    if (hasAerobaticRig) {
        const gunGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.038 * S, 0.42 * S], [0.026 * S, 0.44 * S], [0.026 * S, 0.76 * S], [0, 0.76 * S]
        ], 8);
        gunGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gun = makeMesh(`cowl_synchronized_gun_${tag}`, gunGeo, matDarkMetal);
            gun.position.set(sgn * 0.15 * S, L.beltlineY + 0.09 * S, 0.86 * S);
            fuselagePivot.add(gun);

            const podGeo = makeLatheProfile([
                [0, -0.34 * S], [0.055 * S, -0.30 * S], [0.068 * S, 0], [0.052 * S, 0.24 * S], [0, 0.34 * S]
            ], 10);
            podGeo.rotateX(Math.PI * 0.5);
            const pod = makeMesh(`aerobatic_smoke_pod_${tag}`, podGeo, matBrass);
            pod.position.set(sgn * (L.strutX + 0.48 * S), L.lowerWingY - 0.09 * S, L.lowerWingZ - 0.04 * S);
            fuselagePivot.add(pod);
            podGeo.dispose();
            makeStrutBetween(`smoke_pod_pylon_${tag}`, [sgn * (L.strutX + 0.48 * S), L.lowerWingY + 0.02 * S, L.lowerWingZ - 0.04 * S], [sgn * (L.strutX + 0.48 * S), L.lowerWingY - 0.08 * S, L.lowerWingZ - 0.04 * S], 0.018 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
        }
        gunGeo.dispose();

        makeStrutBetween('dorsal_radio_mast', [0, 1.38 * S, -1.28 * S], [0, 1.88 * S, -1.36 * S], 0.014 * S, matSteel, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween('radio_aerial_wire', [0, 1.85 * S, -1.36 * S], [0, L.finTopY - 0.14 * S, L.tailZ - 0.02 * S], 0.005 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot });
    }

    const hStabGeo = makeLoftSurface(
        [[-L.tailSpan * 0.5, L.tailY, L.tailZ - 0.04 * S], [0, L.tailY, L.tailZ + 0.06 * S], [L.tailSpan * 0.5, L.tailY, L.tailZ - 0.04 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.036 * S, chord: L.tailChord * 0.58 },
            { t: 0.5, profile: 'airfoil', thickness: 0.082 * S, chord: L.tailChord },
            { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: L.tailChord * 0.58 }
        ],
        { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    fuselagePivot.add(markNamedPart(makeMesh('horizontal_stabilizer', hStabGeo, matWing)));
    hStabGeo.dispose();

    const elevatorPivot = markNamedPart(mountPivotAtLocal('elevator_pivot', fuselagePivot, [0, L.tailY, L.elevHingeZ], {
        role: 'tail_elevator', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
    }));
    const elevMesh = makeMesh('elevator_blade', bakeConvexEdgeHighlight(makeRoundedBox(L.tailSpan * 0.88, 0.038 * S, 0.24 * S, 0.010 * S, 2, 2.4)), matStripe);
    elevMesh.position.set(0, 0, -0.11 * S);
    elevatorPivot.add(elevMesh);

    const vFinGeo = makeLoftSurface(
        [[0, L.tailY - 0.06 * S, L.tailZ + 0.08 * S], [0, L.tailY + 0.48 * S, L.tailZ - 0.02 * S], [0, L.finTopY, L.tailZ - 0.16 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.095 * S, chord: 0.86 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.072 * S, chord: 0.64 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.34 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matBody));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.tailY, L.rudderHingeZ], {
        role: 'tail_rudder', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-30, 30] }
    }));
    const rudderOff = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, controlDeflect * 0.42, 0] });
    const rudderMesh = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.96 * S, 0.36 * S, 0.016 * S, 2, 2.4)), matStripe);
    rudderMesh.position.set(0, 0.46 * S, -0.18 * S);
    const tailBeacon = makeMesh('tail_beacon_light', makeRoundedBox(0.055 * S, 0.055 * S, 0.075 * S, 0.018 * S, 1, 2.4), matLamp, false);
    tailBeacon.position.set(0, 0.94 * S, -0.14 * S);
    rudderOff.add(rudderMesh, tailBeacon);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`tail_brace_${tag}`, [sgn * 0.14 * S, 1.02 * S, L.tailZ + 0.06 * S], [sgn * 0.72 * S, L.tailY - 0.01 * S, L.tailZ - 0.02 * S], 0.014 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });

        const hubX = sgn * (L.gearHalfW - L.tireW * 0.58);
        makeStrutBetween(`gear_strut_fwd_${tag}`, [sgn * 0.34 * S, L.bellyY + 0.04 * S, L.gearZ + 0.24 * S], [hubX, L.rWheel, L.gearZ], 0.032 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`gear_strut_aft_${tag}`, [sgn * 0.34 * S, L.bellyY + 0.04 * S, L.gearZ - 0.30 * S], [hubX, L.rWheel, L.gearZ], 0.030 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_f${tag}_pivot`, fuselagePivot, [sgn * L.gearHalfW, L.rWheel, L.gearZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_f${tag}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: tag, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
    }
    makeStrutBetween('main_gear_spreader_axle', [-(L.gearHalfW - L.tireW * 0.45), L.rWheel, L.gearZ], [L.gearHalfW - L.tireW * 0.45, L.rWheel, L.gearZ], 0.028 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot });

    makeStrutBetween('tailwheel_strut_l', [0.06 * S, 1.04 * S, L.tailWheelZ + 0.10 * S], [0.045 * S, L.rTailWheel, L.tailWheelZ], 0.016 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });
    makeStrutBetween('tailwheel_strut_r', [-0.06 * S, 1.04 * S, L.tailWheelZ + 0.10 * S], [-0.045 * S, L.rTailWheel, L.tailWheelZ], 0.016 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });
    const tailWheelPivot = markNamedPart(mountPivotAtLocal('wheel_tail_pivot', fuselagePivot, [0, L.rTailWheel, L.tailWheelZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_tail', tailWheelPivot, { scale: S, wheelR: L.rTailWheel, tireW: 0.08 * S, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        mountSurfaceDecal(`decal_roundel_${tag}`, upperWingMesh, matRoundel, [0.74 * S, 0.74 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
            offsetUV: [sgn * (L.halfSpan * 0.72), 0.04 * S], parent: fuselagePivot
        });
        mountSurfaceDecal(`decal_fuselage_${tag}`, fuselageMesh, matFuselageStripe, [1.28 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
            offsetUV: [sgn * 1.18 * S, 0.02 * S], parent: fuselagePivot
        });
    }
    mountSurfaceDecal('decal_tail_fin_l', vFinMesh, matTailMark, [0.28 * S, 0.32 * S], {
        face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0.02 * S, -0.02 * S], parent: fuselagePivot
    });
    mountSurfaceDecal('decal_tail_fin_r', vFinMesh, matTailMark, [0.28 * S, 0.32 * S], {
        face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [-0.02 * S, -0.02 * S], parent: fuselagePivot
    });

    addSocket('driver_seat', fuselagePivot, cockpit?.driverSeatPos || [0, L.cockpitFloorY + 0.14 * S, -0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', propellerPivot, [0, 0, 0.28 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });
    if (hasAerobaticRig) {
        addSocket('smoke_trail_l', fuselagePivot, [L.strutX + 0.48 * S, L.lowerWingY - 0.09 * S, L.lowerWingZ - 0.38 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
        addSocket('smoke_trail_r', fuselagePivot, [-(L.strutX + 0.48 * S), L.lowerWingY - 0.09 * S, L.lowerWingZ - 0.38 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    }

    addAutoCollider(fuselageMesh, { name: 'col_biplane_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({ name: 'col_biplane_upper_wing', type: 'box', parentNode: fuselagePivot, center: [0, L.upperWingY + 0.02 * S, L.upperWingZ], halfExtents: [L.halfSpan, 0.10 * S, L.upperChord * 0.54], layer: 'vehicle' });
    addCollider({ name: 'col_biplane_lower_wing', type: 'box', parentNode: fuselagePivot, center: [0, L.lowerWingY + 0.04 * S, L.lowerWingZ], halfExtents: [L.lowerHalfSpan, 0.09 * S, L.wingChord * 0.50], layer: 'vehicle' });
    addCollider({ name: 'col_biplane_tail', type: 'box', parentNode: fuselagePivot, center: [0, L.tailY + 0.36 * S, L.tailZ - 0.12 * S], halfExtents: [L.tailSpan * 0.5, 0.48 * S, 0.56 * S], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.gearZ - L.tailWheelZ).toFixed(4))
        }
    });
}