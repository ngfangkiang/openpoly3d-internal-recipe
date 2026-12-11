// Asset: heavy_cargo_plane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// High-wing turboprop cargo transport with articulated rear loading ramp, twin hydraulic pistons,
// spinning 2/4-engine propellers, swept empennage, tricycle tandem gear, and 512px aviation livery.

export const meta = {
    id: 'heavy_cargo_plane',
    name: 'Heavy Cargo Plane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flyable_aircraft', 'openable_cargo_ramp', 'spinning_propellers'],
    sceneTags: ['aircraft', 'cargo_plane', 'aviation', 'airport', 'transport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'air_freight', options: ['air_freight', 'tactical_olive', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 10.6, min: 9.0, max: 12.2, step: 0.8 },
        engineCount: { type: 'select', group: 'structure', default: 'quad_prop', options: ['twin_prop', 'quad_prop'] },
        rampOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Air Freight Quad', values: { colorway: 'air_freight', accentColor: '', wingSpan: 10.6, engineCount: 'quad_prop', rampOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Twin Short', values: { colorway: 'arctic_rescue', accentColor: '', wingSpan: 9.0, engineCount: 'twin_prop', rampOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Lifter Open', values: { colorway: 'air_freight', accentColor: '', wingSpan: 12.2, engineCount: 'quad_prop', rampOpen: 0.85, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Tactical Ops', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', wingSpan: 10.6, engineCount: 'quad_prop', rampOpen: 0.5, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Rescue Twin Ramp', values: { colorway: 'arctic_rescue', accentColor: '#FF9E2C', wingSpan: 9.8, engineCount: 'twin_prop', rampOpen: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_tractor', 'airport_control_tower', 'cargo_container_pallet', 'runway_pushback_tug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['air_freight', 'tactical_olive', 'arctic_rescue'], 'air_freight');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanVal = clamp(options.wingSpan, 9.0, 12.2, 10.6);
    const engineCount = pick(options.engineCount, ['twin_prop', 'quad_prop'], 'quad_prop');
    const rampOpen = clamp(options.rampOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanVal, engineCount, rampOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        air_freight: {
            body: '#EEF3F8', belly: '#3B4859', stripe: '#2563EB', accent: '#F59E0B',
            trim: '#2A313C', metal: '#B8C4D0', code: 'AF-408', badge: 'AIR CARGO'
        },
        tactical_olive: {
            body: '#6B7463', belly: '#485046', stripe: '#363C34', accent: '#D4A24C',
            trim: '#272B26', metal: '#8F99A2', code: 'TAC-17', badge: 'AIRLIFT'
        },
        arctic_rescue: {
            body: '#F4F7FA', belly: '#D94032', stripe: '#E04638', accent: '#FFB020',
            trim: '#2B323D', metal: '#C4CFD9', code: 'SAR-09', badge: 'RESCUE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.air_freight;
    const accentHex = resolveHex(accentColor, pal.accent);
    const navGlowHex = resolveHex(accentColor, '#FFF4D2');

    const L = strictLayout({
        S,
        wingSpan: wingSpanVal * S,
        wingHalfSpan: wingSpanVal * 0.5 * S,
        fuseHalfW: 1.08 * S,
        bellyY: 0.78 * S,
        fuseTopY: 2.78 * S,
        fuseMidY: 1.78 * S,
        noseZ: 4.52 * S,
        tailZ: -4.85 * S,
        wingRootY: 2.60 * S,
        wingRootZ: 0.28 * S,
        wingChordRoot: 1.94 * S,
        wingChordTip: 0.90 * S,
        rWheelMain: 0.38 * S,
        tireWMain: 0.26 * S,
        rWheelNose: 0.28 * S,
        tireWNose: 0.20 * S,
        noseGearZ: 2.92 * S,
        mainGearZ: -0.32 * S,
        mainGearX: 1.24 * S,
        rampHingeZ: -1.68 * S,
        rampLength: 1.62 * S,
        rampWidth: 1.38 * S,
        finBaseZ: -3.55 * S,
        finTopY: 5.18 * S,
        isQuad: engineCount === 'quad_prop'
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matBody = makeMat('mat_plane_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.55,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_plane_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_plane_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.38, metalness: 0.10
    });
    const matAccent = makeMat('mat_plane_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.36, metalness: 0.12
    });
    const matTrim = makeMat('mat_plane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_cargo_interior', 'secondary_trim', {
        color: '#3B424D', roughness: 0.80, metalness: 0.10, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_plane_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_plane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_gear_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_gear_rim', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_gear_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_gear_caliper', 'cloth_accent', {
        color: accentHex, roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matCargoCrate = makeMat('mat_cargo_crate', 'wood_natural', {
        color: '#A97846', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_cockpit_glass', 'glass_clear', {
        color: '#7EC8EC', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matLandingLight = makeMat('mat_landing_light', 'emissive_core', {
        color: navGlowHex, roughness: 0.12, metalness: 0.04,
        emissive: navGlowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: navGlowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: navGlowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF2D3B', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2D3B', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2D3B', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2D3B', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#1CE874', roughness: 0.14, metalness: 0.04,
        emissive: '#1CE874', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#1CE874', dayEmissiveIntensity: 0.30,
        nightEmissive: '#1CE874', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: '#7CEEFF', roughness: 0.16, metalness: 0.04,
        emissive: '#7CEEFF', emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#7CEEFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#7CEEFF', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.56, w, h * 0.20);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, h * 0.78, w, h * 0.08);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.badge, w * 0.06, h * 0.34, w * 0.52);
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pal.code, w * 0.94, h * 0.34, w * 0.34);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.06 });

    const matTailDecal = makeCanvasDecal('mat_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.18, w * 0.84, h * 0.14);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.08, h * 0.35, w * 0.84, h * 0.08);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 76px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.68, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.06 });

    const matWingRoundel = makeCanvasDecal('mat_wing_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.44;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = pal.stripe;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.66, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = accentHex;
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.air_freight;
        const ax = rHex(applied.accentColor, p.accent);
        const lg = rHex(applied.accentColor, '#FFF4D2');
        if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.body);
        if (matByName.mat_plane_belly) matByName.mat_plane_belly.color.set(p.belly);
        if (matByName.mat_plane_stripe) matByName.mat_plane_stripe.color.set(p.stripe);
        if (matByName.mat_plane_accent) matByName.mat_plane_accent.color.set(ax);
        if (matByName.mat_gear_caliper) matByName.mat_gear_caliper.color.set(ax);
        if (matByName.mat_plane_trim) matByName.mat_plane_trim.color.set(p.trim);
        if (matByName.mat_plane_metal) matByName.mat_plane_metal.color.set(p.metal);
        if (matByName.mat_landing_light) {
            matByName.mat_landing_light.color.set(lg);
            setDayEmissive(matByName.mat_landing_light, lg, 0.28);
            setNightEmissive(matByName.mat_landing_light, lg, 1.65);
        }
    });

    // Helper inside buildAsset: 12-vertex closed rounded-rect fuselage ring (shared topology across all stations)
    const makeFuseProfile = (hw, topY, botY, flatBotRatio = 0.72) => {
        const midY = (topY + botY) * 0.5;
        const hh = (topY - botY) * 0.5;
        const fb = hw * flatBotRatio;
        return [
            [0, topY],
            [hw * 0.58, topY - hh * 0.06],
            [hw * 0.94, midY + hh * 0.44],
            [hw, midY],
            [hw * 0.94, midY - hh * 0.52],
            [fb, botY],
            [0, botY - hh * 0.03],
            [-fb, botY],
            [-hw * 0.94, midY - hh * 0.52],
            [-hw, midY],
            [-hw * 0.94, midY + hh * 0.44],
            [-hw * 0.58, topY - hh * 0.06]
        ];
    };

    // Single-Root Kinematic Tree: anim_root -> fuselage_pivot
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-12, 12], z: [-22, 22] }
    }));

    // 1. PRIMARY: Sculpted Main Fuselage Loft (tail -> upswept cargo beaver-tail -> barrel -> stepped nose)
    const fusePath = [
        [0, 0, L.tailZ],
        [0, 0, -3.55 * S],
        [0, 0, -1.78 * S],
        [0, 0, -0.45 * S],
        [0, 0, 1.85 * S],
        [0, 0, 2.85 * S],
        [0, 0, 3.68 * S],
        [0, 0, 4.22 * S]
    ];
    const fuseStations = [
        { t: 0.00, profile: makeFuseProfile(0.24 * S, 2.74 * S, 2.26 * S, 0.55) },
        { t: 0.14, profile: makeFuseProfile(0.62 * S, 2.78 * S, 1.78 * S, 0.64) },
        { t: 0.34, profile: makeFuseProfile(L.fuseHalfW, L.fuseTopY, L.bellyY, 0.76) },
        { t: 0.52, profile: makeFuseProfile(L.fuseHalfW, L.fuseTopY, L.bellyY, 0.78) },
        { t: 0.74, profile: makeFuseProfile(L.fuseHalfW * 0.98, L.fuseTopY - 0.04 * S, L.bellyY, 0.76) },
        { t: 0.85, profile: makeFuseProfile(0.92 * S, 2.54 * S, 0.86 * S, 0.70) },
        { t: 0.94, profile: makeFuseProfile(0.66 * S, 1.98 * S, 0.96 * S, 0.62) },
        { t: 1.00, profile: makeFuseProfile(0.42 * S, 1.72 * S, 1.12 * S, 0.55) }
    ];
    const fuseGeo = makeLoftSurface(fusePath, fuseStations, {
        tubularSeg: 32, radialSeg: 12, closed: false,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_body', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    // Nose weather-radar radome cap (watertight lathe rotated along +Z)
    const radomeGeo = makeLatheProfile([
        [0, 0], [0.43 * S, 0.02 * S], [0.42 * S, 0.12 * S],
        [0.34 * S, 0.28 * S], [0.18 * S, 0.42 * S], [0, 0.48 * S]
    ], 16);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = makeMesh('nose_radome', radomeGeo, matTrim);
    radomeMesh.position.set(0, 1.42 * S, 4.14 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    // Lower belly skid fairing & fuselage cheatline trim
    const bellyFairing = makeMesh('belly_keel_fairing', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.24 * S, 4.15 * S, 0.07 * S, 2, smooth)), matBelly);
    bellyFairing.position.set(0, L.bellyY + 0.09 * S, 0.52 * S);
    fuselagePivot.add(bellyFairing);

    // 2. FLIGHT DECK COCKPIT (Recessed Bay, Glare Shield, Twin Pilot Seats & Multi-Pane Glazing)
    const cockpitRecess = makeMesh('cockpit_bay_recess', makeRoundedBox(1.52 * S, 0.62 * S, 0.96 * S, 0.06 * S, 2, smooth), matInterior);
    cockpitRecess.position.set(0, 2.22 * S, 3.06 * S);
    const cockpitBrow = makeMesh('cockpit_roof_brow', bakeConvexEdgeHighlight(makeRoundedBox(1.58 * S, 0.14 * S, 0.88 * S, 0.05 * S, 2, smooth)), matBody);
    cockpitBrow.position.set(0, 2.58 * S, 2.94 * S);
    const dashGlare = makeMesh('cockpit_glare_shield', makeRoundedBox(1.36 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, smooth), matTrim);
    dashGlare.position.set(0, 2.08 * S, 3.36 * S);
    const avionicsGlow = makeMesh('cockpit_mfd_strip', makeRoundedBox(1.12 * S, 0.08 * S, 0.04 * S, 0.01 * S, 1, 2.4), matCabinGlow, false);
    avionicsGlow.position.set(0, 2.10 * S, 3.16 * S);
    fuselagePivot.add(cockpitRecess, cockpitBrow, dashGlare, avionicsGlow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatBack = makeMesh(`pilot_seat_${tag}`, makeRoundedBox(0.36 * S, 0.44 * S, 0.14 * S, 0.04 * S, 2, smooth), matTrim);
        seatBack.position.set(sgn * 0.34 * S, 2.22 * S, 2.86 * S);
        fuselagePivot.add(seatBack);
    }

    // Wrap-around faceted cargo cockpit windshield + center & corner mullions
    const glassFrontL = makeMesh('windshield_front_l', makeRoundedBox(0.58 * S, 0.42 * S, 0.05 * S, 0.012 * S, 1, 2.4), matGlass, false);
    glassFrontL.position.set(0.32 * S, 2.30 * S, 3.50 * S);
    glassFrontL.rotation.set(-0.46, 0.24, 0);
    const glassFrontR = makeMesh('windshield_front_r', makeRoundedBox(0.58 * S, 0.42 * S, 0.05 * S, 0.012 * S, 1, 2.4), matGlass, false);
    glassFrontR.position.set(-0.32 * S, 2.30 * S, 3.50 * S);
    glassFrontR.rotation.set(-0.46, -0.24, 0);
    const glassSideL = makeMesh('windshield_side_l', makeRoundedBox(0.05 * S, 0.36 * S, 0.56 * S, 0.012 * S, 1, 2.4), matGlass, false);
    glassSideL.position.set(0.76 * S, 2.30 * S, 3.14 * S);
    glassSideL.rotation.set(0, 0.28, -0.14);
    const glassSideR = makeMesh('windshield_side_r', makeRoundedBox(0.05 * S, 0.36 * S, 0.56 * S, 0.012 * S, 1, 2.4), matGlass, false);
    glassSideR.position.set(-0.76 * S, 2.30 * S, 3.14 * S);
    glassSideR.rotation.set(0, -0.28, 0.14);
    const centerMullion = makeMesh('windshield_mullion_center', makeRoundedBox(0.06 * S, 0.46 * S, 0.09 * S, 0.015 * S, 1, 2.4), matTrim);
    centerMullion.position.set(0, 2.30 * S, 3.55 * S);
    centerMullion.rotation.x = -0.46;
    fuselagePivot.add(glassFrontL, glassFrontR, glassSideL, glassSideR, centerMullion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pillar = makeMesh(`windshield_pillar_${tag}`, makeRoundedBox(0.06 * S, 0.44 * S, 0.09 * S, 0.015 * S, 1, 2.4), matTrim);
        pillar.position.set(sgn * 0.62 * S, 2.30 * S, 3.40 * S);
        pillar.rotation.set(-0.38, sgn * 0.45, 0);
        fuselagePivot.add(pillar);
    }

    // Side circular cargo portholes (3 per side)
    const portholeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.085 * S, 0.04 * S], [0, 0.03 * S]], 12);
    portholeGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, pz] of [1.55, 0.55, -0.55].entries()) {
            const port = makeMesh(`porthole_${tag}_${idx + 1}`, portholeGeo, matGlass, false);
            port.position.set(sgn * (L.fuseHalfW - 0.01 * S), 1.98 * S, pz * S);
            if (sgn < 0) port.rotation.y = Math.PI;
            fuselagePivot.add(port);
        }
    }
    portholeGeo.dispose();

    // 3. RECESSED REAR CARGO BAY + ARTICULATED LOADING RAMP + COUPLED TWIN HYDRAULIC PISTONS
    const cargoBayShell = makeMesh('cargo_bay_recess', makeRecessedPanel(L.rampWidth + 0.18 * S, 1.16 * S, 1.56 * S, 0.10 * S, 1.32 * S, 0.02 * S, { upAxis: '-z' }), matInterior);
    cargoBayShell.position.set(0, L.bellyY + 0.66 * S, L.rampHingeZ + 0.42 * S);
    fuselagePivot.add(cargoBayShell);

    // Interior cargo pallet strapped inside bay (visible when ramp opens)
    const palletBase = makeMesh('cargo_pallet_base', makeRoundedBox(1.06 * S, 0.12 * S, 1.10 * S, 0.02 * S, 1, 2.4), matMetal);
    palletBase.position.set(0, L.bellyY + 0.20 * S, L.rampHingeZ + 0.42 * S);
    const cargoCrate = makeMesh('cargo_crate_hero', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.68 * S, 0.94 * S, 0.04 * S, 2, smooth)), matCargoCrate);
    cargoCrate.position.set(0, L.bellyY + 0.60 * S, L.rampHingeZ + 0.42 * S);
    const crateStrap = makeMesh('cargo_crate_strap', makeRoundedBox(0.96 * S, 0.70 * S, 0.14 * S, 0.015 * S, 1, 2.4), matAccent);
    crateStrap.position.set(0, L.bellyY + 0.60 * S, L.rampHingeZ + 0.42 * S);
    fuselagePivot.add(palletBase, cargoCrate, crateStrap);

    const cargoRampPivot = markNamedPart(mountPivotAtLocal('cargo_ramp_pivot', fuselagePivot, [0, L.bellyY + 0.10 * S, L.rampHingeZ], {
        role: 'cargo_ramp_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-4, 56] }, defaultOpenRatio: rampOpen
    }));
    // Closed ramp angles upward along the upswept beaver-tail (-0.42 rad); opening swings it downward (+X) to touch runway
    const rampAngleX = -0.42 + rampOpen * 0.88;
    const rampHost = makeOffsetGroup(cargoRampPivot, 'cargo_ramp_offset', { rot: [rampAngleX, 0, 0] });
    const rampSlab = markNamedPart(makeMesh('cargo_ramp_door', bakeConvexEdgeHighlight(makeRoundedBox(L.rampWidth, 0.13 * S, L.rampLength, 0.028 * S, 2, smooth)), matBelly));
    rampSlab.position.set(0, 0, -L.rampLength * 0.5);
    const rampTread = makeMesh('cargo_ramp_tread', makeRoundedBox(L.rampWidth - 0.18 * S, 0.03 * S, L.rampLength - 0.16 * S, 0.01 * S, 1, 2.4), matTrim);
    rampTread.position.set(0, 0.062 * S, -L.rampLength * 0.5);
    const rampLip = makeMesh('cargo_ramp_tip_lip', makeRoundedBox(L.rampWidth - 0.08 * S, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.4), matAccent);
    rampLip.position.set(0, 0.01 * S, -L.rampLength - 0.04 * S);
    rampHost.add(rampSlab, rampTread, rampLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`cargo_ramp_rail_${tag}`, makeRoundedBox(0.06 * S, 0.14 * S, L.rampLength * 0.86, 0.015 * S, 1, 2.4), matMetal);
        rail.position.set(sgn * (L.rampWidth * 0.5 - 0.05 * S), 0.11 * S, -L.rampLength * 0.48);
        rampHost.add(rail);
        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            fuselagePivot, [sgn * (L.rampWidth * 0.46), L.bellyY + 1.06 * S, L.rampHingeZ - 0.24 * S],
            rampHost, [sgn * (L.rampWidth * 0.46), 0.12 * S, -L.rampLength * 0.56],
            [0.038 * S, 0.022 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.35 }
        );
    }

    // 4. HIGH-MOUNTED WING BOX, SWEPT TAPERED WINGS, WINGLETS & ARTICULATED AILERONS
    const wingBox = makeMesh('center_wing_box', bakeConvexEdgeHighlight(makeRoundedBox(2.26 * S, 0.44 * S, 2.34 * S, 0.12 * S, 2, smooth)), matBody);
    wingBox.position.set(0, L.wingRootY + 0.04 * S, L.wingRootZ);
    fuselagePivot.add(wingBox);

    const wingMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPath = [
            [sgn * 0.72 * S, L.wingRootY, L.wingRootZ],
            [sgn * (L.wingHalfSpan * 0.56), L.wingRootY - 0.08 * S, L.wingRootZ - 0.18 * S],
            [sgn * L.wingHalfSpan, L.wingRootY - 0.18 * S, L.wingRootZ - 0.46 * S]
        ];
        const wingStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.36 * S, chord: L.wingChordRoot },
            { t: 0.56, profile: 'airfoil', thickness: 0.27 * S, chord: L.wingChordRoot * 0.78 },
            { t: 1.0, profile: 'airfoil', thickness: 0.14 * S, chord: L.wingChordTip }
        ];
        const wGeo = makeLoftSurface(wingPath, wingStations, {
            tubularSeg: 14, radialSeg: 12, closed: false,
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        const wMesh = markNamedPart(makeMesh(`main_wing_${side}`, wGeo, matBody));
        fuselagePivot.add(wMesh);
        wingMeshes[side] = wMesh;
        wGeo.dispose();

        // Upturned aerodynamic winglet + navigation strobe light
        const wlPath = [
            [sgn * (L.wingHalfSpan - 0.05 * S), L.wingRootY - 0.18 * S, L.wingRootZ - 0.46 * S],
            [sgn * (L.wingHalfSpan + 0.26 * S), L.wingRootY + 0.44 * S, L.wingRootZ - 0.68 * S]
        ];
        const wlGeo = makeLoftSurface(wlPath, [
            { t: 0.0, profile: 'airfoil', thickness: 0.11 * S, chord: L.wingChordTip * 0.88 },
            { t: 1.0, profile: 'airfoil', thickness: 0.06 * S, chord: L.wingChordTip * 0.44 }
        ], { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
        fuselagePivot.add(makeMesh(`winglet_${side}`, wlGeo, matStripe));
        wlGeo.dispose();

        const navMat = side === 'l' ? matNavRed : matNavGreen;
        const navLight = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.10 * S, 0.08 * S, 0.18 * S, 0.025 * S, 1, 2.4), navMat, false);
        navLight.position.set(sgn * (L.wingHalfSpan + 0.04 * S), L.wingRootY - 0.16 * S, L.wingRootZ - 0.04 * S);
        fuselagePivot.add(navLight);

        // Articulated outboard aileron
        const ailX = sgn * (L.wingHalfSpan * 0.74);
        const ailY = L.wingRootY - 0.13 * S;
        const ailZ = L.wingRootZ - 0.90 * S;
        const ailLen = L.wingHalfSpan * 0.34;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'control_surface_aileron', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const ailOff = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, sgn * -0.08, 0] });
        const ailMesh = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(ailLen, 0.07 * S, 0.28 * S, 0.02 * S, 1, 2.5)), matStripe);
        ailMesh.position.set(0, 0, -0.12 * S);
        ailOff.add(ailMesh);
        makeStrutBetween(`aileron_hinge_${side}`, [ailX, ailY, ailZ + 0.14 * S], [ailX, ailY, ailZ - 0.04 * S], 0.025 * S, matMetal, { parent: fuselagePivot });
    }

    // 5. TURBOPROP ENGINE NACELLES & SPINNING 4-BLADE PROPELLERS (2 or 4 engines via engineCount knob)
    const engineFracs = L.isQuad ? [0.36, 0.64] : [0.42];
    const nacelleGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.04 * S], [0.32 * S, 0.28 * S],
        [0.34 * S, 0.96 * S], [0.28 * S, 1.56 * S], [0.18 * S, 1.78 * S], [0, 1.82 * S]
    ], 14);
    nacelleGeo.rotateX(Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([
        [0, 0], [0.17 * S, 0.02 * S], [0.16 * S, 0.12 * S], [0.10 * S, 0.28 * S], [0, 0.36 * S]
    ], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeRoundedBox(0.11 * S, 0.82 * S, 0.026 * S, 0.010 * S, 1, 2.6, 0.82);
    const bladeTipGeo = makeRoundedBox(0.105 * S, 0.12 * S, 0.028 * S, 0.008 * S, 1, 2.6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, frac] of engineFracs.entries()) {
            const engTag = `${side}${idx + 1}`;
            const engX = sgn * (L.wingHalfSpan * frac);
            const engY = L.wingRootY - 0.28 * S - frac * 0.08 * S;
            const engZ = L.wingRootZ - 0.34 * S - frac * 0.18 * S;

            const nac = makeMesh(`engine_nacelle_${engTag}`, nacelleGeo, matBody);
            nac.position.set(engX, engY, engZ);
            fuselagePivot.add(nac);

            // Pylon fairing bridging nacelle into wing underside
            const pylon = makeMesh(`engine_pylon_${engTag}`, makeRoundedBox(0.32 * S, 0.30 * S, 1.18 * S, 0.05 * S, 2, smooth), matBelly);
            pylon.position.set(engX, engY + 0.22 * S, engZ + 0.66 * S);
            fuselagePivot.add(pylon);

            // Recessed chin air-intake scoop under nacelle front
            const chinScoop = makeMesh(`engine_intake_${engTag}`, makeRecessedPanel(0.30 * S, 0.20 * S, 0.36 * S, 0.032 * S, 0.16 * S, 0.012 * S), matTrim);
            chinScoop.position.set(engX, engY - 0.22 * S, engZ + 1.46 * S);
            fuselagePivot.add(chinScoop);

            // Side-aft exhaust pipe
            const exhPipe = makeMesh(`engine_exhaust_${engTag}`, makeTaperedTube([
                [engX, engY - 0.04 * S, engZ + 0.32 * S],
                [engX, engY - 0.08 * S, engZ - 0.18 * S]
            ], [0.09 * S, 0.075 * S], 6, 8), matTrim);
            fuselagePivot.add(exhPipe);

            // Spinning 4-blade propeller pivot (centered at spinner origin)
            const propPivot = markNamedPart(mountPivotAtLocal(`prop_${engTag}_pivot`, fuselagePivot, [engX, engY, engZ + 1.82 * S], {
                role: 'propeller_spin', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 140, spinAxis: 'z' }
            }));
            const spinner = makeMesh(`prop_spinner_${engTag}`, spinnerGeo, matMetal);
            propPivot.add(spinner);

            for (let b = 0; b < 4; b++) {
                const ang = (b * Math.PI) * 0.5;
                const bHolder = makeGroup(`prop_blade_holder_${engTag}_${b + 1}`);
                bHolder.rotation.z = ang;
                const blade = makeMesh(`prop_blade_${engTag}_${b + 1}`, bladeGeo, matTrim);
                blade.position.set(0, 0.48 * S, 0.08 * S);
                blade.rotation.y = 0.32;
                const tip = makeMesh(`prop_tip_${engTag}_${b + 1}`, bladeTipGeo, matAccent);
                tip.position.set(0, 0.86 * S, 0.08 * S);
                tip.rotation.y = 0.32;
                bHolder.add(blade, tip);
                propPivot.add(bHolder);
            }
        }
    }
    nacelleGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();
    bladeTipGeo.dispose();

    // 6. EMPENNAGE: DORSAL SPINE FILLET, SWEPT VERTICAL FIN, ARTICULATED RUDDER & HORIZONTAL STABILIZERS
    // Upward d_trim dorsal spine (normalHint: [0,1,0], binormalHint: [1,0,0] -> scaleX = +Y height, scaleY = +X half-width)
    const spineGeo = makeLoftSurface([
        [0, 2.74 * S, -1.65 * S],
        [0, 2.76 * S, -2.55 * S],
        [0, 3.16 * S, -3.45 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.10 * S, scaleY: 0.24 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.22 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.42 * S, scaleY: 0.16 * S }
    ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    fuselagePivot.add(makeMesh('dorsal_tail_spine', spineGeo, matBody));
    spineGeo.dispose();

    const vFinGeo = makeLoftSurface([
        [0, 2.52 * S, L.finBaseZ],
        [0, 3.85 * S, L.finBaseZ - 0.48 * S],
        [0, L.finTopY, L.finBaseZ - 0.96 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.30 * S, chord: 2.08 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.22 * S, chord: 1.56 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.98 * S }
    ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', vFinGeo, matBody));
    fuselagePivot.add(vFinMesh);
    vFinGeo.dispose();

    // Articulated swept rudder matched to vertical fin trailing edge
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, 3.82 * S, L.finBaseZ - 1.24 * S], {
        role: 'control_surface_rudder', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOff = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.22, 0, 0] });
    const rudderMesh = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 2.18 * S, 0.44 * S, 0.025 * S, 1, 2.5)), matStripe);
    rudderMesh.position.set(0, 0, -0.18 * S);
    rudderOff.add(rudderMesh);

    // Tail top anti-collision strobe beacon
    const tailBeacon = makeMesh('tail_strobe_beacon', makeRoundedBox(0.12 * S, 0.12 * S, 0.22 * S, 0.04 * S, 1, 2.4), matNavRed, false);
    tailBeacon.position.set(0, L.finTopY + 0.03 * S, L.finBaseZ - 0.96 * S);
    fuselagePivot.add(tailBeacon);

    // Left & Right Horizontal Stabilizers + Articulated Elevators
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabGeo = makeLoftSurface([
            [sgn * 0.24 * S, 2.66 * S, L.finBaseZ - 0.32 * S],
            [sgn * 2.48 * S, 2.74 * S, L.finBaseZ - 0.78 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.20 * S, chord: 1.28 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.64 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
        fuselagePivot.add(makeMesh(`horiz_stabilizer_${side}`, hStabGeo, matBody));
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * 1.38 * S, 2.70 * S, L.finBaseZ - 1.12 * S], {
            role: 'control_surface_elevator', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const elevOff = makeOffsetGroup(elevPivot, `elevator_${side}_offset`, { rot: [0, sgn * -0.14, 0] });
        const elevMesh = makeMesh(`elevator_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.07 * S, 0.28 * S, 0.02 * S, 1, 2.5)), matStripe);
        elevMesh.position.set(0, 0, -0.12 * S);
        elevOff.add(elevMesh);
    }

    // 7. SIDE MAIN-GEAR SPONSONS & TRICYCLE TANDEM LANDING GEAR (Zero Wheel Clipping, Radial AO)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponson = makeMesh(`gear_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.72 * S, 2.68 * S, 0.14 * S, 2, smooth)), matBelly);
        sponson.position.set(sgn * (L.fuseHalfW + 0.12 * S), L.bellyY + 0.36 * S, L.mainGearZ);
        fuselagePivot.add(sponson);

        // Main landing gear pivot (retractable around X/Z) -> tandem bogie wheels planted on y = 0
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, L.bellyY + 0.18 * S, L.mainGearZ], {
            role: 'landing_gear_main', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 4] }
        }));
        const dropY = L.rWheelMain - (L.bellyY + 0.18 * S);
        makeStrutBetween(`main_oleo_${side}`, [0, 0.08 * S, 0], [0, dropY + 0.02 * S, 0], [0.075 * S, 0.055 * S], matChrome, { parent: gearPivot });
        makeStrutBetween(`main_drag_brace_${side}`, [0, 0.04 * S, 0.38 * S], [0, dropY + 0.16 * S, 0], 0.04 * S, matTrim, { parent: gearPivot });
        const bogieBeam = makeMesh(`main_bogie_beam_${side}`, makeRoundedBox(0.16 * S, 0.12 * S, 1.06 * S, 0.03 * S, 1, 2.4), matTrim);
        bogieBeam.position.set(0, dropY, 0);
        gearPivot.add(bogieBeam);

        for (const [wIdx, dz] of [0.46, -0.46].entries()) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}${wIdx + 1}_pivot`, gearPivot, [0, dropY, dz * S], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_main_${side}${wIdx + 1}`, wPivot, {
                scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // Nose Landing Gear (retractable aft around +X, twin nose wheels on horizontal axle stub)
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.16 * S, L.noseGearZ], {
        role: 'landing_gear_nose', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 92] }
    }));
    const noseDropY = L.rWheelNose - (L.bellyY + 0.16 * S);
    makeStrutBetween('nose_oleo_strut', [0, 0.10 * S, 0], [0, noseDropY + 0.06 * S, 0], [0.068 * S, 0.048 * S], matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, 0.04 * S, -0.34 * S], [0, noseDropY + 0.18 * S, 0], 0.036 * S, matTrim, { parent: gearFrontPivot });
    makeStrutBetween('nose_axle_stub', [-0.20 * S, noseDropY, 0], [0.20 * S, noseDropY, 0], 0.038 * S, matMetal, { parent: gearFrontPivot });
    const noseLightPod = makeMesh('nose_landing_light', makeRoundedBox(0.18 * S, 0.10 * S, 0.09 * S, 0.02 * S, 1, 2.4), matLandingLight, false);
    noseLightPod.position.set(0, noseDropY + 0.28 * S, 0.08 * S);
    gearFrontPivot.add(noseLightPod);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, noseDropY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nHolder = makeGroup(`nose_wheel_holder_${side}`);
        nHolder.position.set(sgn * 0.16 * S, 0, 0);
        wheelFrontPivot.add(nHolder);
        buildVehicleWheel(`wheel_nose_${side}`, nHolder, {
            scale: S, wheelR: L.rWheelNose, tireW: L.tireWNose, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }

    // 8. HERO ASYMMETRY, AVIONICS HARDWARE & 512px LIVERY DECALS (4-View Polish)
    // Offset dorsal SATCOM teardrop dome (+X) + twin UHF blade antennas + starboard pitot cluster
    const satcomDome = makeMesh('dorsal_satcom_dome', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 1.08 * S, 0.10 * S, 2, smooth)), matBody);
    satcomDome.position.set(0.14 * S, L.fuseTopY + 0.08 * S, 1.56 * S);
    const uhfBlade1 = makeMesh('dorsal_uhf_antenna_fwd', makeRoundedBox(0.035 * S, 0.34 * S, 0.22 * S, 0.01 * S, 1, 2.4), matTrim);
    uhfBlade1.position.set(-0.12 * S, L.fuseTopY + 0.16 * S, -0.96 * S);
    uhfBlade1.rotation.x = -0.24;
    const bellyBeacon = makeMesh('belly_strobe_beacon', makeRoundedBox(0.12 * S, 0.09 * S, 0.16 * S, 0.03 * S, 1, 2.4), matNavRed, false);
    bellyBeacon.position.set(0, L.bellyY - 0.02 * S, 0.85 * S);
    const crewDoorTrim = makeMesh('crew_door_frame_r', makeRecessedPanel(0.06 * S, 0.96 * S, 0.58 * S, 0.04 * S, 0.025 * S, 0.01 * S, { upAxis: '-x' }), matTrim);
    crewDoorTrim.position.set(-L.fuseHalfW + 0.01 * S, 1.56 * S, 2.12 * S);
    fuselagePivot.add(satcomDome, uhfBlade1, bellyBeacon, crewDoorTrim);

    // Asymmetric port refueling / air-data boom probe near cockpit nose
    makeStrutBetween('airdata_probe_l', [0.68 * S, 1.66 * S, 3.66 * S], [0.76 * S, 1.64 * S, 4.24 * S], [0.032 * S, 0.016 * S], matChrome, { parent: fuselagePivot });

    // Wing-root landing floodlights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flood = makeMesh(`wing_floodlight_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.06 * S, 0.02 * S, 1, 2.4), matLandingLight, false);
        flood.position.set(sgn * 1.52 * S, L.wingRootY - 0.02 * S, L.wingRootZ + 0.94 * S);
        fuselagePivot.add(flood);
    }

    // 512px Livery Decals (conformed to fuselage flanks, tail fin & upper wings)
    mountSurfaceDecal('decal_livery_l', fuselageMesh, matSideLivery, [2.75 * S, 0.64 * S], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0.35 * S, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_livery_r', fuselageMesh, matSideLivery, [2.75 * S, 0.64 * S], {
        face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-0.35 * S, 0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_tail_l', vFinMesh, matTailDecal, [0.84 * S, 0.44 * S], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0.06 * S, 0.12 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_tail_r', vFinMesh, matTailDecal, [0.84 * S, 0.44 * S], {
        face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-0.06 * S, 0.12 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_wing_roundel_l', wingMeshes.l, matWingRoundel, [0.86 * S, 0.86 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, offsetUV: [0.55 * S, 0.08 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('decal_wing_roundel_r', wingMeshes.r, matWingRoundel, [0.86 * S, 0.86 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, offsetUV: [-0.55 * S, 0.08 * S], conformToSurface: 'auto', parent: fuselagePivot
    });

    // 9. STANDARD SOCKETS & ANALYTICAL OBB COLLIDERS
    addSocket('driver_seat', fuselagePivot, [0.34 * S, 2.04 * S, 2.94 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', fuselagePivot, [0, L.bellyY + 0.24 * S, -0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', fuselagePivot, [0, L.bellyY + 0.24 * S, 0.72 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(fuselageMesh, { name: 'col_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [L.wingHalfSpan * 0.52, L.wingRootY - 0.08 * S, L.wingRootZ - 0.20 * S],
        halfExtents: [L.wingHalfSpan * 0.48, 0.22 * S, 0.78 * S],
        rot: [0, -0.06, -0.02]
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [-L.wingHalfSpan * 0.52, L.wingRootY - 0.08 * S, L.wingRootZ - 0.20 * S],
        halfExtents: [L.wingHalfSpan * 0.48, 0.22 * S, 0.78 * S],
        rot: [0, 0.06, 0.02]
    });
    addCollider({
        name: 'col_vertical_tail', type: 'box', parentNode: fuselagePivot, layer: 'vehicle',
        center: [0, 3.88 * S, L.finBaseZ - 0.46 * S],
        halfExtents: [0.22 * S, 1.32 * S, 0.88 * S],
        rot: [-0.18, 0, 0]
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}