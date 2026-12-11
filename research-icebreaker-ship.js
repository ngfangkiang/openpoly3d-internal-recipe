// Asset: research_icebreaker_ship | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Polar research icebreaker vessel with spoon-raked hull, open-pillar 3-sided glazed wheelhouse,
// rotating marine radar, twin stern propellers, articulated rudder, and optional helipad + hydraulic deck crane.

export const meta = {
    id: 'research_icebreaker_ship',
    name: 'Research Icebreaker Ship',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotary_radar', 'articulated_crane', 'helipad_landing'],
    sceneTags: ['ship', 'icebreaker', 'arctic', 'research_vessel', 'port', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'polar_crimson', options: ['polar_crimson', 'expedition_orange', 'nordic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 7.6, min: 6.6, max: 8.8, step: 0.55 },
        hasHelipadAndCrane: { type: 'boolean', group: 'structure', default: true },
        craneDeploy: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Polar Crimson', values: { colorway: 'polar_crimson', accentColor: '', hullLength: 7.6, hasHelipadAndCrane: true, craneDeploy: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Survey Hull', values: { colorway: 'nordic_cobalt', accentColor: '', hullLength: 6.6, hasHelipadAndCrane: false, craneDeploy: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Expedition Deployed', values: { colorway: 'expedition_orange', accentColor: '', hullLength: 8.8, hasHelipadAndCrane: true, craneDeploy: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Watch', values: { colorway: 'polar_crimson', accentColor: '#00E5FF', hullLength: 7.6, hasHelipadAndCrane: true, craneDeploy: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Oceanographic Open Aft', values: { colorway: 'expedition_orange', accentColor: '#FF9E2C', hullLength: 8.2, hasHelipadAndCrane: false, craneDeploy: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_research_buoy', 'polar_supply_helicopter', 'port_gantry_crane', 'expedition_snowcat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['polar_crimson', 'expedition_orange', 'nordic_cobalt'], 'polar_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 6.6, 8.8, 7.6);
    const hasHelipadAndCrane = options.hasHelipadAndCrane !== undefined ? Boolean(options.hasHelipadAndCrane) : true;
    const craneDeploy = clamp(options.craneDeploy, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasHelipadAndCrane, craneDeploy, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        polar_crimson: {
            hull: '#C93B4B', lowerHull: '#252A34', superWhite: '#EEF5FB',
            deck: '#525964', safety: '#FF9E2C', crane: '#E69A28',
            light: '#00E5FF', stripe: '#FFF6E5'
        },
        expedition_orange: {
            hull: '#D95B26', lowerHull: '#232830', superWhite: '#F4F7FA',
            deck: '#49525E', safety: '#D4A24C', crane: '#E8B838',
            light: '#FF9E2C', stripe: '#EEF5FB'
        },
        nordic_cobalt: {
            hull: '#2B5F96', lowerHull: '#1C2430', superWhite: '#F0F5FA',
            deck: '#4E5866', safety: '#E86A2C', crane: '#E86A2C',
            light: '#00E5FF', stripe: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.polar_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenM = hullLength * S;
    const beamM = 2.36 * S;
    const L = strictLayout({
        S,
        length: lenM,
        halfL: lenM * 0.5,
        beam: beamM,
        halfB: beamM * 0.5,
        waterlineY: 0.56 * S,
        mainDeckY: 1.18 * S,
        foreDeckY: 1.44 * S,
        superZ: lenM * 0.06,
        superLen: lenM * 0.30,
        superW: beamM * 0.78,
        tier1H: 0.64 * S,
        tier2H: 0.52 * S,
        bridgeH: 0.58 * S,
        rProp: 0.23 * S,
        propX: 0.44 * S,
        propY: 0.28 * S,
        propZ: -lenM * 0.5 + 0.52 * S,
        rudderZ: -lenM * 0.5 + 0.24 * S,
        craneX: -beamM * 0.32,
        craneZ: -lenM * 0.14,
        helipadZ: -lenM * 0.33,
        helipadY: 1.56 * S,
        rHelipad: 0.92 * S,
        rDome: 0.22 * S
    });

    const tier1TopY = L.mainDeckY + L.tier1H;
    const tier2TopY = tier1TopY + L.tier2H;
    const bridgeRoofY = tier2TopY + L.bridgeH;

    // Materials (5-tier roughness ladder >= 0.22 spread)
    const matHull = makeMat('mat_hull_upper', 'primary_surface', {
        color: pal.hull, roughness: 0.32, metalness: 0.14, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matLowerHull = makeMat('mat_hull_lower', 'secondary_trim', {
        color: pal.lowerHull, roughness: 0.64, metalness: 0.12, microKind: 'metal'
    });
    const matSuper = makeMat('mat_superstructure', 'primary_surface', {
        color: pal.superWhite, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.30
    });
    const matDeck = makeMat('mat_deck_steel', 'secondary_trim', {
        color: pal.deck, roughness: 0.84, metalness: 0.06, microKind: 'metal'
    });
    const matRubber = makeMat('mat_fender_rubber', 'secondary_trim', {
        color: '#20242C', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_steel_hw', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_prop_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSafety = makeMat('mat_safety_accent', 'cloth_accent', {
        color: pal.safety, roughness: 0.38, metalness: 0.08
    });
    const matCrane = makeMat('mat_crane_yellow', 'cloth_accent', {
        color: pal.crane, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.35
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matSearchlight = makeMat('mat_searchlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: '#FFCF86', roughness: 0.16, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.15,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.15,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#22DD66', roughness: 0.14, metalness: 0.05,
        emissive: '#22DD66', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#22DD66', dayEmissiveIntensity: 0.25,
        nightEmissive: '#22DD66', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    // 512px Hull Livery Decal
    const matHullDecal = makeCanvasDecal('mat_hull_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.06, h * 0.14);
        ctx.lineTo(w * 0.16, h * 0.14);
        ctx.lineTo(w * 0.09, h * 0.86);
        ctx.lineTo(w * 0.01, h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.safety;
        ctx.beginPath();
        ctx.moveTo(w * 0.19, h * 0.14);
        ctx.lineTo(w * 0.25, h * 0.14);
        ctx.lineTo(w * 0.18, h * 0.86);
        ctx.lineTo(w * 0.12, h * 0.86);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RV-07 POLARIS', w * 0.30, h * 0.44, w * 0.66);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillStyle = '#D6E4F0';
        ctx.fillText('ARCTIC RESEARCH', w * 0.30, h * 0.74, w * 0.64);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.05 });

    // 512px Bridge Radar Screen Decal (full-bleed behind glass)
    const matRadarScreen = makeCanvasDecal('mat_radar_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1D2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        const cx = w * 0.28;
        const cy = h * 0.5;
        for (const r of [h * 0.14, h * 0.28, h * 0.40]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = '#22DD66';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + h * 0.34, cy - h * 0.22);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('ICE SONAR 78.2N', w * 0.54, h * 0.34, w * 0.42);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('FLOE THICK: 2.4M', w * 0.54, h * 0.58, w * 0.42);
        ctx.fillStyle = '#22DD66';
        ctx.fillText('PWR: 100% READY', w * 0.54, h * 0.80, w * 0.42);
    }, {
        width: 512, height: 220, transparent: false, roughness: 0.18,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    // 512px Circular Helipad "H" Marking Decal
    const matHelipadDecal = makeCanvasDecal('mat_helipad_marking', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B424D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFCC33';
        ctx.lineWidth = w * 0.065;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.022;
        ctx.setLineDash([28, 18]);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.465, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 260px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', cx, cy + 12, w * 0.55);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.82, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.polar_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_hull_upper) matByName.mat_hull_upper.color.set(p.hull);
        if (matByName.mat_hull_lower) matByName.mat_hull_lower.color.set(p.lowerHull);
        if (matByName.mat_superstructure) matByName.mat_superstructure.color.set(p.superWhite);
        if (matByName.mat_deck_steel) matByName.mat_deck_steel.color.set(p.deck);
        if (matByName.mat_safety_accent) matByName.mat_safety_accent.color.set(p.safety);
        if (matByName.mat_crane_yellow) matByName.mat_crane_yellow.color.set(p.crane);
        if (matByName.mat_searchlight) {
            matByName.mat_searchlight.color.set(lx);
            setDayEmissive(matByName.mat_searchlight, lx, 0.25);
            setNightEmissive(matByName.mat_searchlight, lx, 1.55);
        }
    });

    // Root Chassis Pivot (ocean pitch/roll)
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // =========================================================================
    // 1. SCULPTED ICEBREAKER HULL (Lower Anti-Fouling + Upper Freeboard Loft)
    // =========================================================================
    const hullProfile = (halfW, yBot, yTop, flatBottomRatio, flareRatio) => {
        const fb = Math.max(0.02 * S, halfW * flatBottomRatio);
        const midY = yBot + (yTop - yBot) * 0.48;
        const topW = Math.max(0.025 * S, halfW * flareRatio);
        return [
            [0, yTop],
            [topW, yTop],
            [halfW, midY],
            [fb, yBot],
            [0, yBot],
            [-fb, yBot],
            [-halfW, midY],
            [-topW, yTop]
        ];
    };

    const lowerPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.25],
        [0, 0, L.halfL * 0.35],
        [0, 0, L.halfL * 0.68],
        [0, 0, L.halfL * 0.88]
    ];
    const lowerStations = [
        { t: 0.0, profile: hullProfile(L.halfB * 0.72, 0.22 * S, L.waterlineY, 0.74, 1.02) },
        { t: 0.18, profile: hullProfile(L.halfB * 0.92, 0.02 * S, L.waterlineY, 0.76, 1.02) },
        { t: 0.42, profile: hullProfile(L.halfB * 0.99, 0.0, L.waterlineY, 0.78, 1.01) },
        { t: 0.72, profile: hullProfile(L.halfB * 0.95, 0.0, L.waterlineY, 0.68, 1.02) },
        { t: 0.89, profile: hullProfile(L.halfB * 0.56, 0.14 * S, L.waterlineY, 0.38, 1.08) },
        { t: 1.0, profile: hullProfile(0.06 * S, 0.44 * S, L.waterlineY, 0.22, 1.12) }
    ];
    const lowerHullGeo = makeLoftSurface(lowerPts, lowerStations, {
        tubularSeg: 26, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    chassisPivot.add(markNamedPart(makeMesh('hull_lower_antifouling', lowerHullGeo, matLowerHull)));
    lowerHullGeo.dispose();

    const upperPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.15],
        [0, 0, L.halfL * 0.34],
        [0, 0, L.halfL * 0.68],
        [0, 0, L.halfL * 0.92],
        [0, 0, L.halfL]
    ];
    const upperStations = [
        { t: 0.0, profile: hullProfile(L.halfB * 0.76, L.waterlineY - 0.02 * S, L.mainDeckY, 0.96, 1.02) },
        { t: 0.16, profile: hullProfile(L.halfB * 0.95, L.waterlineY - 0.02 * S, L.mainDeckY, 0.97, 1.03) },
        { t: 0.44, profile: hullProfile(L.halfB * 1.0, L.waterlineY - 0.02 * S, L.mainDeckY, 0.98, 1.02) },
        { t: 0.67, profile: hullProfile(L.halfB * 0.97, L.waterlineY - 0.02 * S, L.foreDeckY - 0.06 * S, 0.95, 1.04) },
        { t: 0.84, profile: hullProfile(L.halfB * 0.68, L.waterlineY - 0.02 * S, L.foreDeckY, 0.86, 1.09) },
        { t: 0.96, profile: hullProfile(L.halfB * 0.24, L.waterlineY + 0.08 * S, L.foreDeckY + 0.08 * S, 0.60, 1.15) },
        { t: 1.0, profile: hullProfile(0.055 * S, L.waterlineY + 0.24 * S, L.foreDeckY + 0.12 * S, 0.35, 1.10) }
    ];
    const upperHullGeo = makeLoftSurface(upperPts, upperStations, {
        tubularSeg: 30, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullUpperMesh = markNamedPart(makeMesh('hull_upper_freeboard', upperHullGeo, matHull));
    chassisPivot.add(hullUpperMesh);
    upperHullGeo.dispose();

    // Hull Livery Decals (Port & Starboard)
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`hull_livery_${face === '+x' ? 'l' : 'r'}`, hullUpperMesh, matHullDecal, [L.length * 0.34, 0.44 * S], {
            face, surfaceOffset: 0.008 * S, offsetUV: [L.length * 0.06, -0.06 * S], conformToSurface: 'auto', parent: chassisPivot
        });
    }

    // Heavy Rubber Ice-Belt Rubbing Strakes (Port & Starboard)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strakePts = [
            [sgn * L.halfB * 0.77, L.waterlineY + 0.04 * S, -L.halfL + 0.04 * S],
            [sgn * L.halfB * 0.97, L.waterlineY + 0.04 * S, -L.halfL * 0.70],
            [sgn * L.halfB * 1.02, L.waterlineY + 0.04 * S, 0],
            [sgn * L.halfB * 0.99, L.waterlineY + 0.06 * S, L.halfL * 0.35],
            [sgn * L.halfB * 0.70, L.waterlineY + 0.12 * S, L.halfL * 0.70],
            [sgn * 0.10 * S, L.waterlineY + 0.28 * S, L.halfL * 0.98]
        ];
        const strake = makeMesh(`ice_rubbing_strake_${tag}`, makeTaperedTube(strakePts, 0.055 * S, 24, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matRubber);
        chassisPivot.add(strake);
    }

    // Armored Bow Ice-Knife Stem & Twin Bow Anchors
    const stemPts = [
        [0, 0.12 * S, L.halfL * 0.66],
        [0, 0.46 * S, L.halfL * 0.88],
        [0, L.foreDeckY + 0.14 * S, L.halfL + 0.02 * S]
    ];
    chassisPivot.add(makeMesh('bow_ice_knife', makeTaperedTube(stemPts, [0.065 * S, 0.075 * S, 0.055 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), matDarkIron));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ancX = sgn * L.halfB * 0.56;
        const ancY = L.waterlineY + 0.54 * S;
        const ancZ = L.halfL * 0.76;
        const hawse = makeMesh(`hawsepipe_${tag}`, makeRoundedBox(0.08 * S, 0.14 * S, 0.16 * S, 0.025 * S, 2, 2.4), matDarkIron);
        hawse.position.set(ancX, ancY, ancZ);
        hawse.rotation.y = sgn * 0.46;
        const flukePts = [
            [-0.10 * S, 0.08 * S], [-0.04 * S, -0.10 * S], [0.04 * S, -0.10 * S],
            [0.10 * S, 0.08 * S], [0.05 * S, 0.02 * S], [-0.05 * S, 0.02 * S]
        ];
        const anchor = makeMesh(`bow_anchor_${tag}`, makeBeveledExtrude(flukePts, 0.05 * S, 0.01 * S), matDarkIron);
        anchor.position.set(ancX + sgn * 0.04 * S, ancY - 0.12 * S, ancZ + 0.02 * S);
        anchor.rotation.set(0.12, sgn * (Math.PI * 0.5 - 0.46), 0);
        chassisPivot.add(hawse, anchor);
    }

    // Decks, Bulwark Rails, Bow Windlass & Bollards
    const aftDeck = makeMesh('aft_working_deck', makeRoundedBox(L.beam * 0.88, 0.06 * S, L.length * 0.52, 0.02 * S, 2, 2.5), matDeck);
    aftDeck.position.set(0, L.mainDeckY + 0.008 * S, -L.halfL * 0.44);
    const foreDeck = makeMesh('forecastle_deck', makeRoundedBox(L.beam * 0.72, 0.06 * S, L.length * 0.24, 0.03 * S, 2, 2.4), matDeck);
    foreDeck.position.set(0, L.foreDeckY + 0.006 * S, L.halfL * 0.56);
    chassisPivot.add(aftDeck, foreDeck);

    // Bow Windlass Winch & Cargo Hatch
    const windlassBase = makeMesh('bow_windlass_base', makeRoundedBox(0.56 * S, 0.18 * S, 0.34 * S, 0.025 * S, 2, 2.4), matDarkIron);
    windlassBase.position.set(0, L.foreDeckY + 0.11 * S, L.halfL * 0.72);
    const winchDrumGeo = makeLatheProfile([[0, -0.24 * S], [0.11 * S, -0.24 * S], [0.11 * S, -0.20 * S], [0.075 * S, -0.18 * S], [0.075 * S, 0.18 * S], [0.11 * S, 0.20 * S], [0.11 * S, 0.24 * S], [0, 0.24 * S]], 14);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const windlassDrum = makeMesh('bow_windlass_drum', winchDrumGeo, matSteel);
    windlassDrum.position.set(0, L.foreDeckY + 0.24 * S, L.halfL * 0.72);
    winchDrumGeo.dispose();

    const foreHatch = makeMesh('fore_cargo_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.18 * S, 0.62 * S, 0.03 * S, 2, 2.4)), matSafety);
    foreHatch.position.set(0, L.foreDeckY + 0.10 * S, L.halfL * 0.44);
    chassisPivot.add(windlassBase, windlassDrum, foreHatch);

    // Side Bulwark Stanchions & Top Safety Handrail along Aft Deck
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * L.halfB * 0.90;
        const railY = L.mainDeckY + 0.28 * S;
        makeStrutBetween(`aft_rail_top_${tag}`, [railX, railY, -L.halfL + 0.16 * S], [railX, railY, -L.halfL * 0.08], 0.020 * S, matSuper, { parent: chassisPivot });
        for (const [idx, zPos] of [-L.halfL + 0.20 * S, -L.halfL * 0.62, -L.halfL * 0.34, -L.halfL * 0.10].entries()) {
            makeStrutBetween(`aft_stanchion_${tag}_${idx}`, [railX, L.mainDeckY - 0.02 * S, zPos], [railX, railY, zPos], 0.018 * S, matSuper, { parent: chassisPivot });
        }
        // Mooring Bollards
        for (const [bTag, bz, by] of [['aft', -L.halfL + 0.38 * S, L.mainDeckY], ['fwd', L.halfL * 0.56, L.foreDeckY]]) {
            const bollard = makeMesh(`bollard_${bTag}_${tag}`, makeRoundedBox(0.11 * S, 0.14 * S, 0.18 * S, 0.02 * S, 2, 2.4), matDarkIron);
            bollard.position.set(sgn * (bTag === 'fwd' ? L.halfB * 0.56 : L.halfB * 0.80), by + 0.07 * S, bz);
            chassisPivot.add(bollard);
        }
    }

    // =========================================================================
    // 2. MULTI-TIER SUPERSTRUCTURE, LIFEBOATS & OPEN-PILLAR 3-SIDED WHEELHOUSE
    // =========================================================================
    const tier1 = markNamedPart(makeMesh('superstructure_tier1', bakeConvexEdgeHighlight(makeRoundedBox(L.superW, L.tier1H + 0.06 * S, L.superLen, 0.06 * S, 2, 2.3)), matSuper));
    tier1.position.set(0, L.mainDeckY + L.tier1H * 0.5 - 0.02 * S, L.superZ);
    chassisPivot.add(tier1);

    // Tier 1 Side Recessed Portholes & Watertight Doors
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.superW * 0.5 + 0.012 * S);
        const door = makeMesh(`deckhouse_door_${tag}`, makeRecessedPanel(0.05 * S, 0.42 * S, 0.28 * S, 0.025 * S, 0.025 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkIron);
        door.position.set(px, L.mainDeckY + 0.28 * S, L.superZ - L.superLen * 0.24);
        chassisPivot.add(door);
        for (const [idx, zOff] of [0.06 * S, 0.46 * S].entries()) {
            const win = makeMesh(`tier1_window_${tag}_${idx}`, makeRecessedPanel(0.05 * S, 0.20 * S, 0.26 * S, 0.024 * S, 0.025 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkIron);
            win.position.set(px, L.mainDeckY + 0.38 * S, L.superZ + zOff);
            const pane = makeMesh(`tier1_pane_${tag}_${idx}`, makeRoundedBox(0.02 * S, 0.13 * S, 0.19 * S, 0.004 * S, 1, 2.5), matCabinGlow, false);
            pane.position.set(sgn * (L.superW * 0.5 + 0.024 * S), L.mainDeckY + 0.38 * S, L.superZ + zOff);
            chassisPivot.add(win, pane);
        }
    }

    // Tier 2 Accommodation Deck (Inset cleanly from Tier 1)
    const tier2W = L.superW * 0.84;
    const tier2Len = L.superLen * 0.80;
    const tier2Z = L.superZ + L.superLen * 0.06;
    const tier2 = markNamedPart(makeMesh('superstructure_tier2', bakeConvexEdgeHighlight(makeRoundedBox(tier2W, L.tier2H + 0.04 * S, tier2Len, 0.05 * S, 2, 2.3)), matSuper));
    tier2.position.set(0, tier1TopY + L.tier2H * 0.5 - 0.01 * S, tier2Z);
    chassisPivot.add(tier2);

    // Twin Enclosed Polar Lifeboats on Sculpted Davit Cradles (Port & Starboard of Tier 2)
    const boatGeo = makeLatheProfile([
        [0, -0.44 * S], [0.14 * S, -0.34 * S], [0.18 * S, -0.10 * S],
        [0.18 * S, 0.16 * S], [0.13 * S, 0.36 * S], [0, 0.46 * S]
    ], 12, [1.0, 1.0, 0.86]);
    boatGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (tier2W * 0.5 + 0.22 * S);
        const by = tier1TopY + 0.26 * S;
        const bz = tier2Z - 0.10 * S;
        const boat = makeMesh(`lifeboat_${tag}`, boatGeo, matSafety);
        boat.position.set(bx, by, bz);
        chassisPivot.add(boat);
        for (const [dIdx, dz] of [-0.26 * S, 0.26 * S].entries()) {
            makeStrutBetween(`davit_arm_${tag}_${dIdx}`, [sgn * (tier2W * 0.46), tier1TopY - 0.02 * S, bz + dz], [bx, by - 0.08 * S, bz + dz], 0.026 * S, matDarkIron, { parent: chassisPivot });
        }
    }
    boatGeo.dispose();

    // Open-Pillar 3-Sided Glazed Wheelhouse / Navigation Bridge (aoOccluder = false on glass!)
    const bridgeW = tier2W * 0.88;
    const bridgeLen = tier2Len * 0.56;
    const bridgeZ = tier2Z + tier2Len * 0.20;
    const sillH = 0.20 * S;
    const sillY = tier2TopY + sillH * 0.5;
    const bridgeSill = makeMesh('bridge_lower_sill', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, sillH + 0.04 * S, bridgeLen, 0.03 * S, 2, 2.4)), matSuper);
    bridgeSill.position.set(0, sillY - 0.01 * S, bridgeZ);
    const bridgeBackWall = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW * 0.96, L.bridgeH, 0.14 * S, 0.025 * S, 2, 2.4)), matSuper);
    bridgeBackWall.position.set(0, tier2TopY + L.bridgeH * 0.5, bridgeZ - bridgeLen * 0.5 + 0.07 * S);
    const bridgeRoof = markNamedPart(makeMesh('bridge_visor_roof', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW + 0.18 * S, 0.10 * S, bridgeLen + 0.22 * S, 0.03 * S, 2, 2.4)), matSuper));
    bridgeRoof.position.set(0, bridgeRoofY + 0.02 * S, bridgeZ + 0.05 * S);
    chassisPivot.add(bridgeSill, bridgeBackWall, bridgeRoof);

    // 6 Angled Open Pillars (Forward raked mullions + side corner posts)
    const winBotY = tier2TopY + sillH - 0.01 * S;
    const winTopY = bridgeRoofY - 0.01 * S;
    const fwdBotZ = bridgeZ + bridgeLen * 0.48;
    const fwdTopZ = bridgeZ + bridgeLen * 0.54;
    const pillarCoords = [
        [-bridgeW * 0.46, fwdBotZ, -bridgeW * 0.46, fwdTopZ],
        [-bridgeW * 0.16, fwdBotZ, -bridgeW * 0.16, fwdTopZ],
        [bridgeW * 0.16, fwdBotZ, bridgeW * 0.16, fwdTopZ],
        [bridgeW * 0.46, fwdBotZ, bridgeW * 0.46, fwdTopZ],
        [-bridgeW * 0.46, bridgeZ - bridgeLen * 0.04, -bridgeW * 0.46, bridgeZ - bridgeLen * 0.04],
        [bridgeW * 0.46, bridgeZ - bridgeLen * 0.04, bridgeW * 0.46, bridgeZ - bridgeLen * 0.04]
    ];
    for (const [idx, [x0, z0, x1, z1]] of pillarCoords.entries()) {
        makeStrutBetween(`bridge_pillar_${idx}`, [x0, winBotY, z0], [x1, winTopY, z1], 0.024 * S, matDarkIron, { parent: chassisPivot });
    }

    // 3-Sided Wraparound Glazed Windows (aoOccluder = false)
    const winH = winTopY - winBotY;
    const winMidY = (winBotY + winTopY) * 0.5;
    const fwdGlass = makeMesh('bridge_windshield_glass', makeRoundedBox(bridgeW * 0.90, winH, 0.022 * S, 0.005 * S, 1, 2.5), matGlass, false);
    fwdGlass.position.set(0, winMidY, (fwdBotZ + fwdTopZ) * 0.5 - 0.012 * S);
    fwdGlass.rotation.x = -Math.atan2(fwdTopZ - fwdBotZ, winH);
    fwdGlass.userData.aoOccluder = false;
    chassisPivot.add(fwdGlass);
    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`bridge_side_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, winH, bridgeLen * 0.84, 0.005 * S, 1, 2.5), matGlass, false);
        sideGlass.position.set(sgn * (bridgeW * 0.475), winMidY, bridgeZ + 0.02 * S);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    // Bridge Interior Console, 512px Radar Screen, Helm Chair & Night Glow Strip
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(bridgeW * 0.72, 0.24 * S, 0.22 * S, 0.02 * S, 2, 2.4), matDarkIron);
    helmConsole.position.set(0, tier2TopY + 0.22 * S, bridgeZ + bridgeLen * 0.26);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('bridge_radar_display', helmConsole, matRadarScreen, [bridgeW * 0.54, 0.14 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });
    const helmChair = makeMesh('bridge_captain_chair', makeRoundedBox(0.24 * S, 0.30 * S, 0.22 * S, 0.03 * S, 2, 2.3), matRubber);
    helmChair.position.set(0, tier2TopY + 0.20 * S, bridgeZ - 0.04 * S);
    const bridgeGlowStrip = makeMesh('bridge_interior_light', makeRoundedBox(bridgeW * 0.52, 0.03 * S, 0.08 * S, 0.008 * S, 1, 2.5), matCabinGlow, false);
    bridgeGlowStrip.position.set(0, bridgeRoofY - 0.04 * S, bridgeZ + 0.06 * S);
    chassisPivot.add(helmChair, bridgeGlowStrip);

    // Cantilevered Port & Starboard Bridge Wings + Navigation Lamps + Twin Forward Searchlights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingW = (L.halfB - bridgeW * 0.5) + 0.08 * S;
        const wingX = sgn * (bridgeW * 0.5 + wingW * 0.5 - 0.04 * S);
        const wing = makeMesh(`bridge_wing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(wingW, 0.16 * S, 0.42 * S, 0.025 * S, 2, 2.4)), matSuper);
        wing.position.set(wingX, tier2TopY + 0.08 * S, bridgeZ + 0.12 * S);
        makeStrutBetween(`bridge_wing_brace_${tag}`, [sgn * bridgeW * 0.48, tier1TopY + 0.18 * S, bridgeZ + 0.12 * S], [sgn * (L.halfB - 0.08 * S), tier2TopY + 0.02 * S, bridgeZ + 0.12 * S], 0.028 * S, matSuper, { parent: chassisPivot });
        const navLamp = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.09 * S, 0.015 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLamp.position.set(sgn * (L.halfB + 0.02 * S), tier2TopY + 0.22 * S, bridgeZ + 0.22 * S);

        // Bridge Brow Ice-Spotting Searchlight
        const slBody = makeMesh(`searchlight_housing_${tag}`, makeRoundedBox(0.14 * S, 0.13 * S, 0.18 * S, 0.025 * S, 2, 2.4), matDarkIron);
        slBody.position.set(sgn * bridgeW * 0.34, bridgeRoofY + 0.13 * S, bridgeZ + bridgeLen * 0.42);
        const slLens = makeMesh(`searchlight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.5), matSearchlight, false);
        slLens.position.set(sgn * bridgeW * 0.34, bridgeRoofY + 0.13 * S, bridgeZ + bridgeLen * 0.51);
        chassisPivot.add(wing, navLamp, slBody, slLens);
    }

    // =========================================================================
    // 3. SMOKESTACK FUNNEL, RADAR MAST & ROTATING X-BAND SCANNER
    // =========================================================================
    const funnelZ = tier2Z - tier2Len * 0.34;
    const funnelH = 0.78 * S;
    const funnel = markNamedPart(makeMesh('exhaust_funnel', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, funnelH, 0.68 * S, 0.06 * S, 2, 2.3, 0.82)), matHull));
    funnel.position.set(0, tier2TopY + funnelH * 0.5 - 0.04 * S, funnelZ);
    const funnelBand = makeMesh('funnel_stripe_band', makeRoundedBox(0.52 * S, 0.14 * S, 0.64 * S, 0.04 * S, 2, 2.3), matSafety);
    funnelBand.position.set(0, tier2TopY + funnelH * 0.64, funnelZ);
    const funnelCowl = makeMesh('funnel_top_cowl', makeRoundedBox(0.46 * S, 0.14 * S, 0.56 * S, 0.04 * S, 2, 2.4), matDarkIron);
    funnelCowl.position.set(0, tier2TopY + funnelH - 0.02 * S, funnelZ);
    chassisPivot.add(funnel, funnelBand, funnelCowl);

    const pipeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.22 * S], [0.052 * S, 0.22 * S], [0, 0.20 * S]], 10);
    for (const sgn of [-1, 1]) {
        const uptake = makeMesh(`exhaust_uptake_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matSteel);
        uptake.position.set(sgn * 0.12 * S, tier2TopY + funnelH + 0.02 * S, funnelZ - 0.04 * S);
        chassisPivot.add(uptake);
    }
    pipeGeo.dispose();

    // A-Frame Radar Mast, Geodesic Satcom Radome & Asymmetric Anemometer Boom
    const mastZ = bridgeZ - 0.02 * S;
    const mastTopY = bridgeRoofY + 1.02 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`mast_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.30 * S, bridgeRoofY + 0.02 * S, mastZ], [sgn * 0.08 * S, mastTopY, mastZ - 0.06 * S], [0.045 * S, 0.032 * S], matSuper, { parent: chassisPivot });
    }
    makeStrutBetween('mast_rear_brace', [0, bridgeRoofY + 0.04 * S, mastZ - 0.38 * S], [0, mastTopY - 0.22 * S, mastZ - 0.05 * S], 0.032 * S, matSuper, { parent: chassisPivot });
    const mastPlatform = makeMesh('mast_radar_platform', makeRoundedBox(0.46 * S, 0.07 * S, 0.36 * S, 0.02 * S, 2, 2.4), matSuper);
    mastPlatform.position.set(0, mastTopY, mastZ - 0.06 * S);
    const mastYardarm = makeMesh('mast_yardarm_asym', makeRoundedBox(0.88 * S, 0.045 * S, 0.055 * S, 0.012 * S, 1, 2.5), matSteel);
    mastYardarm.position.set(0.14 * S, mastTopY - 0.26 * S, mastZ - 0.05 * S);
    const mastBeacon = makeMesh('masthead_strobe', makeRoundedBox(0.07 * S, 0.11 * S, 0.07 * S, 0.02 * S, 1, 2.5), matSearchlight, false);
    mastBeacon.position.set(0.54 * S, mastTopY - 0.18 * S, mastZ - 0.05 * S);
    chassisPivot.add(mastPlatform, mastYardarm, mastBeacon);

    // White Geodesic Satcom Radome (Port-side offset on Bridge Roof for Hero Asymmetry)
    const domePedestal = makeMesh('satcom_pedestal', makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.4), matDarkIron);
    domePedestal.position.set(bridgeW * 0.28, bridgeRoofY + 0.12 * S, bridgeZ - 0.18 * S);
    const radomeGeo = makeLatheProfile([
        [0, 0], [L.rDome * 0.72, 0.04 * S], [L.rDome, L.rDome * 0.85],
        [L.rDome * 0.88, L.rDome * 1.48], [L.rDome * 0.45, L.rDome * 1.88], [0, L.rDome * 2.0]
    ], 16);
    const radome = markNamedPart(makeMesh('satcom_radome', radomeGeo, matSuper));
    radome.position.set(bridgeW * 0.28, bridgeRoofY + 0.18 * S, bridgeZ - 0.18 * S);
    radomeGeo.dispose();
    chassisPivot.add(domePedestal, radome);

    // Rotating Marine Radar Scanner Pivot
    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY + 0.08 * S, mastZ - 0.06 * S], {
        role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const radarHub = makeMesh('radar_motor_hub', makeRoundedBox(0.16 * S, 0.12 * S, 0.16 * S, 0.025 * S, 2, 2.4), matDarkIron);
    const radarBar = makeMesh('radar_scanner_bar', makeRoundedBox(0.84 * S, 0.08 * S, 0.11 * S, 0.02 * S, 2, 2.4), matSuper);
    radarBar.position.set(0, 0.09 * S, 0);
    radarPivot.add(radarHub, radarBar);

    // =========================================================================
    // 4. TWIN STERN PROPELLERS & ARTICULATED RUDDER
    // =========================================================================
    const bladePts = [
        [0, 0.03 * S], [0.06 * S, 0.10 * S], [0.07 * S, L.rProp * 0.85],
        [0.02 * S, L.rProp], [-0.04 * S, L.rProp * 0.88], [-0.03 * S, 0.10 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.022 * S, 0.005 * S);
    const hubGeo = makeLatheProfile([[0, -0.09 * S], [0.065 * S, -0.07 * S], [0.072 * S, 0.05 * S], [0, 0.11 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`prop_shaft_${tag}`, [sgn * L.propX, L.propY + 0.16 * S, L.propZ + 0.46 * S], [sgn * L.propX, L.propY, L.propZ], 0.038 * S, matDarkIron, { parent: chassisPivot });
        makeStrutBetween(`prop_bracket_${tag}`, [sgn * (L.propX * 0.85), L.propY + 0.34 * S, L.propZ + 0.08 * S], [sgn * L.propX, L.propY, L.propZ + 0.08 * S], 0.026 * S, matDarkIron, { parent: chassisPivot });

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, chassisPivot, [sgn * L.propX, L.propY, L.propZ], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 110, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, hubGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const bladeWrap = new THREE.Group();
            bladeWrap.rotation.z = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matBrass);
            blade.rotation.y = sgn * 0.42;
            bladeWrap.add(blade);
            propPivot.add(bladeWrap);
        }
        addSocket(`thruster_fx_${tag}`, propPivot, [0, 0, -0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    bladeGeo.dispose();
    hubGeo.dispose();

    // Articulated Centerline Rudder
    makeStrutBetween('rudder_stock_post', [0, L.waterlineY + 0.08 * S, L.rudderZ], [0, L.propY + 0.18 * S, L.rudderZ], 0.036 * S, matDarkIron, { parent: chassisPivot });
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.propY + 0.04 * S, L.rudderZ], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderPts = [[0.06 * S, -0.22 * S], [0.08 * S, 0.20 * S], [-0.18 * S, 0.18 * S], [-0.22 * S, -0.20 * S]];
    const rudderBlade = makeMesh('rudder_blade', makeBeveledExtrude(rudderPts, 0.05 * S, 0.01 * S, { axis: 'x' }), matLowerHull);
    rudderPivot.add(rudderBlade);

    // =========================================================================
    // 5. AFT RESEARCH DECK, ROV CONTAINER & OPTIONAL HELIPAD + HYDRAULIC CRANE
    // =========================================================================
    // Research Lab Container on Port Mid-Aft Deck
    const labBox = makeMesh('research_lab_container', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 1.06 * S, 0.028 * S, 2, 2.4)), matSafety);
    labBox.position.set(L.halfB * 0.42, L.mainDeckY + 0.24 * S, -L.halfL * 0.22);
    chassisPivot.add(labBox);

    let craneBoomHost = null;
    if (hasHelipadAndCrane) {
        // Elevated Aft Helipad Platform + Support Stanchions + 512px "H" Marking
        const heliPadGeo = makeLatheProfile([
            [0, -0.05 * S], [L.rHelipad * 0.96, -0.05 * S], [L.rHelipad, 0],
            [L.rHelipad, 0.05 * S], [0, 0.05 * S]
        ], 12);
        const heliPad = markNamedPart(makeMesh('aft_helipad_deck', heliPadGeo, matDeck));
        heliPad.position.set(0, L.helipadY, L.helipadZ);
        heliPadGeo.dispose();
        chassisPivot.add(heliPad);

        mountSurfaceDecal('helipad_h_marking', heliPad, matHelipadDecal, [L.rHelipad * 1.66, L.rHelipad * 1.66], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: chassisPivot
        });

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const px = Math.cos(ang) * L.rHelipad * 0.72;
            const pz = L.helipadZ + Math.sin(ang) * L.rHelipad * 0.72;
            makeStrutBetween(`helipad_leg_${i}`, [px, L.mainDeckY - 0.02 * S, pz], [px, L.helipadY - 0.03 * S, pz], 0.032 * S, matDarkIron, { parent: chassisPivot });
        }
        for (const [bIdx, [bx, bz]] of [[-0.66, -0.66], [0.66, -0.66], [-0.66, 0.66], [0.66, 0.66]].entries()) {
            const beacon = makeMesh(`helipad_beacon_${bIdx}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.08 * S, 0.015 * S, 1, 2.5), matCabinGlow, false);
            beacon.position.set(bx * L.rHelipad, L.helipadY + 0.065 * S, L.helipadZ + bz * L.rHelipad);
            chassisPivot.add(beacon);
        }

        // Asymmetric Starboard Articulated Research Crane + Coupled Hydraulic Piston
        const pedGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.48 * S], [0, 0.48 * S]], 12);
        const cranePed = makeMesh('crane_pedestal', pedGeo, matDarkIron);
        cranePed.position.set(L.craneX, L.mainDeckY - 0.02 * S, L.craneZ);
        pedGeo.dispose();
        chassisPivot.add(cranePed);

        const craneYaw = markNamedPart(mountPivotAtLocal('crane_yaw_pivot', chassisPivot, [L.craneX, L.mainDeckY + 0.46 * S, L.craneZ], {
            role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-160, 160] }
        }));
        const craneYawHost = makeOffsetGroup(craneYaw, 'crane_yaw_offset', { rot: [0, -0.35 * craneDeploy, 0] });
        const craneHouse = makeMesh('crane_turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matCrane);
        craneHouse.position.set(0, 0.16 * S, 0);
        craneYawHost.add(craneHouse);

        const craneBoomPivot = markNamedPart(mountPivotAtLocal('crane_boom_pivot', craneYawHost, [0, 0.24 * S, -0.14 * S], {
            role: 'boom_pitch', axes: ['x'], limitsDeg: { x: [-48, 20] }
        }));
        const boomPitchRad = -0.24 - craneDeploy * 0.42;
        craneBoomHost = makeOffsetGroup(craneBoomPivot, 'crane_boom_offset', { rot: [boomPitchRad, 0, 0] });
        const boomLen = 1.24 * S;
        const boomArm = makeMesh('crane_main_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, boomLen, 0.025 * S, 2, 2.4)), matCrane);
        boomArm.position.set(0, 0.04 * S, -boomLen * 0.5 + 0.08 * S);
        craneBoomHost.add(boomArm);

        // Coupled Hydraulic Luffing Piston (look_at_pair, craneBoomHost-local ptB)
        buildTelescopingPiston(
            'crane_luff_piston',
            craneYawHost, [0, 0.06 * S, -0.20 * S],
            craneBoomHost, [0, -0.02 * S, -boomLen * 0.48],
            [0.036 * S, 0.022 * S],
            { cylinder: matDarkIron, rod: matSteel },
            { maxStrokeRatio: 1.9 }
        );

        const craneJibPivot = markNamedPart(mountPivotAtLocal('crane_jib_pivot', craneBoomHost, [0, 0.04 * S, -boomLen + 0.12 * S], {
            role: 'jib_pitch', axes: ['x'], limitsDeg: { x: [-60, 25] }
        }));
        const jibHost = makeOffsetGroup(craneJibPivot, 'crane_jib_offset', { rot: [0.35 + craneDeploy * 0.35, 0, 0] });
        const jibLen = 0.68 * S;
        const jibArm = makeMesh('crane_jib_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.12 * S, jibLen, 0.02 * S, 2, 2.4)), matDarkIron);
        jibArm.position.set(0, 0, -jibLen * 0.5 + 0.04 * S);
        const hookBlock = makeMesh('crane_hook_block', makeRoundedBox(0.10 * S, 0.16 * S, 0.10 * S, 0.02 * S, 2, 2.4), matSafety);
        hookBlock.position.set(0, -0.14 * S, -jibLen + 0.08 * S);
        jibHost.add(jibArm, hookBlock);

        addSocket('claw_tip', jibHost, [0, -0.22 * S, -jibLen + 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    } else {
        // Stern Oceanographic A-Frame Gantry & Scientific ROV Unit (compact_min / alt_silhouette)
        const gantryZ = -L.halfL + 0.34 * S;
        const gantryTopY = L.mainDeckY + 1.04 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`stern_gantry_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * L.halfB * 0.64, L.mainDeckY - 0.02 * S, gantryZ + 0.16 * S], [sgn * L.halfB * 0.42, gantryTopY, gantryZ - 0.08 * S], 0.042 * S, matCrane, { parent: chassisPivot });
        }
        makeStrutBetween('stern_gantry_beam', [-L.halfB * 0.44, gantryTopY, gantryZ - 0.08 * S], [L.halfB * 0.44, gantryTopY, gantryZ - 0.08 * S], 0.048 * S, matCrane, { parent: chassisPivot });
        const rovBody = makeMesh('scientific_rov_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.68 * S, 0.05 * S, 2, 2.3)), matCrane);
        rovBody.position.set(0, L.mainDeckY + 0.22 * S, gantryZ + 0.52 * S);
        const rovDome = makeMesh('rov_camera_dome', makeRoundedBox(0.18 * S, 0.16 * S, 0.12 * S, 0.04 * S, 2, 2.4), matGlass, false);
        rovDome.position.set(0, L.mainDeckY + 0.22 * S, gantryZ + 0.16 * S);
        chassisPivot.add(rovBody, rovDome);
    }

    // =========================================================================
    // 6. SOCKETS & ANALYTICAL COLLIDERS
    // =========================================================================
    addSocket('driver_seat', chassisPivot, [0, tier2TopY + 0.26 * S, bridgeZ - 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, hasHelipadAndCrane ? L.helipadY + 0.06 * S : L.mainDeckY + 0.06 * S, L.helipadZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_ship_hull', type: 'box', parentNode: chassisPivot,
        center: [0, L.mainDeckY * 0.54, 0], halfExtents: [L.halfB * 0.96, L.mainDeckY * 0.54, L.halfL * 0.96], layer: 'vehicle'
    });
    addCollider({
        name: 'col_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, (L.mainDeckY + bridgeRoofY) * 0.5, L.superZ], halfExtents: [L.superW * 0.52, (bridgeRoofY - L.mainDeckY) * 0.52, L.superLen * 0.52], layer: 'vehicle'
    });
    addCollider({
        name: 'col_radar_mast', type: 'capsule', parentNode: chassisPivot,
        center: [0, bridgeRoofY + 0.52 * S, mastZ - 0.06 * S], radius: 0.24 * S, height: 1.05 * S, axis: 'y', layer: 'vehicle'
    });
    if (craneBoomHost) {
        addAutoCollider(craneBoomHost, { name: 'col_crane_boom', type: 'box', parentNode: craneBoomHost, layer: 'vehicle' });
    }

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
            hullLength: Number(L.length.toFixed(4)),
            hullBeam: Number(L.beam.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}