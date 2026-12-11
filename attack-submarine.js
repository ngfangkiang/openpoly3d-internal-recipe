// Asset: attack_submarine | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-root fuselage_pivot
export const meta = {
    id: 'attack_submarine',
    name: 'Attack Submarine',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'submersible_vessel', 'launchable_ordnance'],
    sceneTags: ['vehicle', 'submarine', 'naval', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_slate', options: ['abyssal_slate', 'arctic_stealth', 'crimson_typhoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.2, min: 5.2, max: 7.4, step: 0.2 },
        hasVlsBay: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Hunter', values: { colorway: 'abyssal_slate', accentColor: '', hullLength: 6.2, hasVlsBay: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Scout', values: { colorway: 'arctic_stealth', accentColor: '', hullLength: 5.2, hasVlsBay: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Launch Ready', values: { colorway: 'abyssal_slate', accentColor: '', hullLength: 7.4, hasVlsBay: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Surface Ops', values: { colorway: 'abyssal_slate', accentColor: '#00E5FF', hullLength: 6.4, hasVlsBay: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Typhoon', values: { colorway: 'crimson_typhoon', accentColor: '#FF9E2C', hullLength: 6.0, hasVlsBay: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['naval_torpedo_ordnance', 'coastal_radar_tower', 'harbor_drydock_crane', 'stealth_patrol_corvette'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeLoftSurface, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_slate', 'arctic_stealth', 'crimson_typhoon'], 'abyssal_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.2, 7.4, 6.2);
    const hasVlsBay = options.hasVlsBay !== undefined ? Boolean(options.hasVlsBay) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasVlsBay, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_slate: { upper: '#2B323C', lower: '#6B2A2E', trim: '#1B2028', steel: '#8B96A4', bronze: '#C89642', light: '#00E5FF', hullCode: 'SSN-792' },
        arctic_stealth: { upper: '#465362', lower: '#2A3440', trim: '#1F2630', steel: '#B4C0CC', bronze: '#D4A24C', light: '#64DFDF', hullCode: 'ARC-114' },
        crimson_typhoon: { upper: '#352C32', lower: '#8C2D36', trim: '#1C191E', steel: '#9AA4B0', bronze: '#D49A3A', light: '#FF9E2C', hullCode: 'TYP-048' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_slate;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const rHull = 0.72 * S;
    const hullCenterY = 0.86 * S;
    const sailZ = halfL * 0.16;
    const sailBaseY = hullCenterY + rHull * 0.62;
    const sailH = 1.06 * S;
    const sailTopY = sailBaseY + sailH;
    const vlsCenterZ = halfL * 0.56;

    const L = strictLayout({
        S, length: len, halfL, rHull, hullCenterY,
        hullTopY: hullCenterY + rHull,
        keelY: hullCenterY - rHull - 0.12 * S,
        sailZ, sailBaseY, sailH, sailTopY,
        sailChord: 1.48 * S, sailThick: 0.44 * S,
        planeSpan: 0.76 * S, planeY: sailBaseY + sailH * 0.56,
        vlsCenterZ, vlsLen: 0.96 * S, vlsW: 0.62 * S,
        sternZ: -halfL + 0.12 * S,
        stabZ: -halfL + 0.68 * S,
        rProp: 0.34 * S, rShroud: 0.40 * S,
        mastLift: 0.64 * S,
        hasVlsBay: hasVlsBay ? 1 : 0
    });

    const matHullUpper = makeMat('mat_sub_hull_upper', 'primary_surface', { color: pal.upper, roughness: 0.44, metalness: 0.22, microKind: 'panel_lines' });
    const matHullLower = makeMat('mat_sub_hull_lower', 'secondary_trim', { color: pal.lower, roughness: 0.64, metalness: 0.08, microKind: 'rubber' });
    const matTrim = makeMat('mat_sub_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave' });
    const matSteel = makeMat('mat_sub_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBronze = makeMat('mat_sub_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_sub_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPortRed = makeMat('mat_sub_port_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matStbdGreen = makeMat('mat_sub_stbd_green', 'emissive_core', {
        color: '#28E070', roughness: 0.14, metalness: 0.05,
        emissive: '#28E070', emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: '#28E070', dayEmissiveIntensity: 0.3, nightEmissive: '#28E070', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matWarhead = makeMat('mat_sub_warhead', 'cloth_accent', { color: '#C93B4B', roughness: 0.38, metalness: 0.18 });

    const matSailDecal = makeCanvasDecal('mat_sub_sail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(238, 245, 251, 0.92)';
        ctx.font = '900 108px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.hullCode, w * 0.5, h * 0.44, w * 0.88);
        ctx.fillStyle = lightHex;
        ctx.fillRect(w * 0.14, h * 0.72, w * 0.72, h * 0.07);
        ctx.strokeStyle = 'rgba(238, 245, 251, 0.55)';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08, alphaTest: 0.25 });

    const matHatchDecal = makeCanvasDecal('mat_sub_hatch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 22;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(238, 245, 251, 0.85)';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '800 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESCUE', w * 0.5, h * 0.5, w * 0.52);
    }, { width: 256, height: 256, roughness: 0.52, clipCircle: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_slate;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sub_hull_upper) matByName.mat_sub_hull_upper.color.set(p.upper);
        if (matByName.mat_sub_hull_lower) matByName.mat_sub_hull_lower.color.set(p.lower);
        if (matByName.mat_sub_trim) matByName.mat_sub_trim.color.set(p.trim);
        if (matByName.mat_sub_steel) matByName.mat_sub_steel.color.set(p.steel);
        if (matByName.mat_sub_bronze) matByName.mat_sub_bronze.color.set(p.bronze);
        if (matByName.mat_sub_light) {
            matByName.mat_sub_light.color.set(lx);
            setDayEmissive(matByName.mat_sub_light, lx, 0.28);
            setNightEmissive(matByName.mat_sub_light, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-10, 10] }
    }));

    // 1. Primary Pressure Hull (Watertight Teardrop Lathe along +Z)
    const hullProfile = [
        [0, -L.halfL],
        [L.rHull * 0.17, -L.halfL + 0.04 * S],
        [L.rHull * 0.30, -L.halfL + 0.36 * S],
        [L.rHull * 0.54, -L.halfL + 0.92 * S],
        [L.rHull * 0.80, -L.halfL + 1.56 * S],
        [L.rHull * 0.96, -L.halfL * 0.34],
        [L.rHull, -L.halfL * 0.06],
        [L.rHull, L.halfL * 0.48],
        [L.rHull * 0.94, L.halfL * 0.68],
        [L.rHull * 0.76, L.halfL * 0.84],
        [L.rHull * 0.48, L.halfL * 0.94],
        [L.rHull * 0.22, L.halfL * 0.985],
        [0, L.halfL]
    ];
    const hullGeo = makeLatheProfile(hullProfile, lodSeg(28, 16), [1.0, 1.0, 0.94], 38);
    hullGeo.rotateX(Math.PI * 0.5);
    const hullMesh = markNamedPart(makeMesh('sub_pressure_hull', hullGeo, matHullUpper));
    hullMesh.position.set(0, L.hullCenterY, 0);
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    // Anti-fouling lower belly fairing + docking keel skeg (grounds cleanly on y = 0)
    const bellyPath = [
        [0, L.hullCenterY - L.rHull * 0.44, -L.halfL * 0.72],
        [0, L.hullCenterY - L.rHull * 0.52, -L.halfL * 0.22],
        [0, L.hullCenterY - L.rHull * 0.52, L.halfL * 0.46],
        [0, L.hullCenterY - L.rHull * 0.42, L.halfL * 0.78]
    ];
    const bellyStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.34 * S },
        { t: 0.28, profile: 'd_trim', scaleX: 0.44 * S, scaleY: 0.66 * S },
        { t: 0.76, profile: 'd_trim', scaleX: 0.44 * S, scaleY: 0.66 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.32 * S }
    ];
    const bellyGeo = makeLoftSurface(bellyPath, bellyStations, {
        tubularSeg: lodSeg(18, 10), radialSeg: lodSeg(14, 10),
        normalHint: [0, -1, 0], binormalHint: [1, 0, 0]
    });
    fuselagePivot.add(makeMesh('sub_lower_belly_fairing', bellyGeo, matHullLower));
    bellyGeo.dispose();

    const keelSkeg = makeMesh('sub_docking_keel', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, L.length * 0.46, 0.03 * S, 2, 2.4)), matTrim);
    keelSkeg.position.set(0, L.hullCenterY - L.rHull - 0.02 * S, L.halfL * 0.04);
    fuselagePivot.add(keelSkeg);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bilge = makeMesh(`bilge_keel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, L.length * 0.36, 0.012 * S, 2, 2.4)), matHullLower);
        bilge.position.set(sgn * (L.rHull * 0.78), L.hullCenterY - L.rHull * 0.56, L.halfL * 0.06);
        bilge.rotation.z = sgn * 0.55;
        fuselagePivot.add(bilge);
    }

    // Sculpted Dorsal Deck Casing (upward d_trim: normalHint=[0,1,0], scaleX=+Y, scaleY=+X)
    const deckPath = [
        [0, L.hullCenterY + L.rHull * 0.60, -L.halfL * 0.76],
        [0, L.hullCenterY + L.rHull * 0.72, -L.halfL * 0.24],
        [0, L.hullCenterY + L.rHull * 0.74, L.halfL * 0.52],
        [0, L.hullCenterY + L.rHull * 0.58, L.halfL * 0.80]
    ];
    const deckStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.22 * S },
        { t: 0.25, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.44 * S },
        { t: 0.80, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.44 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.24 * S }
    ];
    const deckGeo = makeLoftSurface(deckPath, deckStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(14, 10),
        normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
    });
    const deckMesh = markNamedPart(makeMesh('sub_dorsal_deck', deckGeo, matHullUpper));
    fuselagePivot.add(deckMesh);
    deckGeo.dispose();

    // Structural Hull Rib Collars & Bow Sonar Dome Seam Ring
    const ribZs = [-L.halfL * 0.34, L.halfL * 0.02, L.halfL * 0.38, L.halfL * 0.74];
    const ribRs = [L.rHull * 0.962, L.rHull * 1.005, L.rHull * 1.005, L.rHull * 0.892];
    for (const [idx, zPos] of ribZs.entries()) {
        const ringGeo = new THREE.TorusGeometry(ribRs[idx], 0.018 * S, 6, lodSeg(24, 14));
        const ring = makeMesh(`hull_rib_band_${idx + 1}`, ringGeo, matTrim);
        ring.position.set(0, L.hullCenterY, zPos);
        fuselagePivot.add(ring);
        ringGeo.dispose();
    }

    // 2. Bow Torpedo Tubes, Hydrophones & Night Searchlights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [rowIdx, yOff, zOff, rRatio] of [[1, 0.10 * S, L.halfL * 0.75, 0.85], [2, -0.14 * S, L.halfL * 0.72, 0.87]]) {
            const tubePanel = makeMesh(
                `torpedo_tube_${tag}_${rowIdx}`,
                makeRecessedPanel(0.08 * S, 0.15 * S, 0.32 * S, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matTrim
            );
            tubePanel.position.set(sgn * (L.rHull * rRatio), L.hullCenterY + yOff, zOff);
            tubePanel.rotation.y = sgn * 0.24;
            fuselagePivot.add(tubePanel);
        }

        const lampPod = makeMesh(`bow_searchlight_pod_${tag}`, makeRoundedBox(0.11 * S, 0.09 * S, 0.22 * S, 0.018 * S, 2, 2.4), matTrim);
        lampPod.position.set(sgn * 0.28 * S, L.hullCenterY + L.rHull * 0.74, L.halfL * 0.76);
        const lampLens = makeMesh(`bow_searchlight_lens_${tag}`, makeRoundedBox(0.075 * S, 0.058 * S, 0.026 * S, 0.01 * S, 1, 2.6), matLight, false);
        lampLens.position.set(sgn * 0.28 * S, L.hullCenterY + L.rHull * 0.74, L.halfL * 0.76 + 0.105 * S);
        fuselagePivot.add(lampPod, lampLens);
    }

    // 3. Conning Tower / Sail + Bridge Window + Nav Lights + Ladder
    const sailPath = [
        [0, L.sailBaseY - 0.10 * S, L.sailZ],
        [0, L.sailBaseY + L.sailH * 0.45, L.sailZ - 0.04 * S],
        [0, L.sailTopY, L.sailZ - 0.09 * S]
    ];
    const sailStations = [
        { t: 0.0, profile: 'airfoil', thickness: L.sailThick * 1.12, chord: L.sailChord * 1.08 },
        { t: 0.5, profile: 'airfoil', thickness: L.sailThick, chord: L.sailChord },
        { t: 1.0, profile: 'airfoil', thickness: L.sailThick * 0.86, chord: L.sailChord * 0.88 }
    ];
    const sailGeo = makeLoftSurface(sailPath, sailStations, {
        tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(18, 12),
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    });
    const sailMesh = markNamedPart(makeMesh('sub_conning_sail', sailGeo, matHullUpper));
    fuselagePivot.add(sailMesh);
    sailGeo.dispose();

    const sailCap = makeMesh('sail_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.sailThick * 0.84, 0.08 * S, L.sailChord * 0.84, 0.02 * S, 2, 2.4)), matTrim);
    sailCap.position.set(0, L.sailTopY - 0.01 * S, L.sailZ - 0.09 * S);
    fuselagePivot.add(sailCap);

    const bridgeRecess = makeMesh('sail_bridge_frame', makeRecessedPanel(L.sailThick * 0.66, 0.18 * S, 0.14 * S, 0.024 * S, 0.055 * S, 0.008 * S), matTrim);
    bridgeRecess.position.set(0, L.sailTopY - 0.22 * S, L.sailZ + L.sailChord * 0.36);
    const bridgeGlass = makeMesh('sail_bridge_glass', makeRoundedBox(L.sailThick * 0.54, 0.12 * S, 0.03 * S, 0.008 * S, 1, 2.6), matGlass, false);
    bridgeGlass.position.set(0, L.sailTopY - 0.22 * S, L.sailZ + L.sailChord * 0.415);
    const bridgeGlow = makeMesh('sail_bridge_console_glow', makeRoundedBox(L.sailThick * 0.42, 0.07 * S, 0.024 * S, 0.006 * S, 1, 2.6), matLight, false);
    bridgeGlow.position.set(0, L.sailTopY - 0.23 * S, L.sailZ + L.sailChord * 0.37);
    fuselagePivot.add(bridgeRecess, bridgeGlass, bridgeGlow);

    // Maritime Port (+X Red) & Starboard (-X Green) Navigation Lights
    for (const [sgn, tag, navMat] of [[1, 'port', matPortRed], [-1, 'stbd', matStbdGreen]]) {
        const navBox = makeMesh(`sail_nav_housing_${tag}`, makeRoundedBox(0.07 * S, 0.09 * S, 0.14 * S, 0.014 * S, 2, 2.4), matTrim);
        navBox.position.set(sgn * (L.sailThick * 0.46), L.sailTopY - 0.14 * S, L.sailZ + L.sailChord * 0.14);
        const navLens = makeMesh(`sail_nav_lens_${tag}`, makeRoundedBox(0.04 * S, 0.055 * S, 0.055 * S, 0.01 * S, 1, 2.6), navMat, false);
        navLens.position.set(sgn * (L.sailThick * 0.49), L.sailTopY - 0.14 * S, L.sailZ + L.sailChord * 0.19);
        fuselagePivot.add(navBox, navLens);
    }

    // Asymmetric Hero Detail 1: Port (+X) Sail Access Ladder + Starboard (-X) Acoustic Beacon
    for (let i = 0; i < 4; i++) {
        const rungY = L.sailBaseY + (0.20 + i * 0.20) * S;
        const rung = makeMesh(`sail_ladder_rung_${i + 1}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.4), matSteel);
        rung.position.set(L.sailThick * 0.50, rungY, L.sailZ - 0.24 * S);
        fuselagePivot.add(rung);
    }
    const beaconDome = makeMesh('sail_stbd_beacon', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.06 * S], [0.036 * S, 0.11 * S], [0, 0.12 * S]], 10), matSteel);
    beaconDome.position.set(-L.sailThick * 0.26, L.sailTopY + 0.02 * S, L.sailZ + 0.16 * S);
    fuselagePivot.add(beaconDome);

    // Sail Hull Code Decals (+X and -X flanks)
    mountSurfaceDecal('sail_code_port', sailMesh, matSailDecal, [0.56 * S, 0.28 * S], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.04 * S, -0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
    });
    mountSurfaceDecal('sail_code_stbd', sailMesh, matSailDecal, [0.56 * S, 0.28 * S], {
        face: '-x', surfaceOffset: 0.005 * S, offsetUV: [-0.04 * S, -0.04 * S], conformToSurface: 'auto', parent: fuselagePivot
    });

    // 4. Sail Fairwater Diving Planes (Articulated Pitch around X)
    const planeTiltRad = openAmount * 0.22;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const planePivot = markNamedPart(mountPivotAtLocal(`dive_plane_${tag}_pivot`, fuselagePivot, [sgn * (L.sailThick * 0.44), L.planeY, L.sailZ + 0.14 * S], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const planeOff = makeOffsetGroup(planePivot, `dive_plane_${tag}_offset`, { rot: [-planeTiltRad, 0, 0] });
        const rootCollar = makeMesh(`dive_plane_collar_${tag}`, new THREE.CylinderGeometry(0.065 * S, 0.065 * S, 0.14 * S, 10), matTrim);
        rootCollar.rotation.z = Math.PI * 0.5;
        rootCollar.position.set(0, 0, 0);
        const planePath = [[0, 0, 0], [sgn * L.planeSpan, 0, -0.10 * S]];
        const planeStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.46 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.28 * S }
        ];
        const planeGeo = makeLoftSurface(planePath, planeStations, {
            tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1]
        });
        planeOff.add(rootCollar, makeMesh(`dive_plane_blade_${tag}`, planeGeo, matHullUpper));
        planeGeo.dispose();
    }

    // 5. Retractable Periscope & Sensor Mast Array (Prismatic Slide on +Y)
    const periscopePivot = markNamedPart(mountPivotAtLocal('periscope_pivot', fuselagePivot, [0, L.sailTopY - 0.22 * S, L.sailZ - 0.12 * S], {
        role: 'periscope_mast', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.mastLift] }, defaultOpenRatio: 0
    }));
    const periscopeOff = makeOffsetGroup(periscopePivot, 'periscope_offset', { pos: [0, openAmount * L.mastLift, 0] });

    const scopeShaft = makeMesh('periscope_shaft', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.56 * S], [0.036 * S, 0.72 * S], [0, 0.72 * S]], 10), matSteel);
    scopeShaft.position.set(0, 0, 0.12 * S);
    const scopeHead = makeMesh('periscope_optical_head', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matTrim);
    scopeHead.position.set(0, 0.75 * S, 0.15 * S);
    const scopeLens = makeMesh('periscope_lens', makeRoundedBox(0.068 * S, 0.062 * S, 0.03 * S, 0.01 * S, 1, 2.6), matLight, false);
    scopeLens.position.set(0, 0.75 * S, 0.235 * S);

    const radarMast = makeMesh('radar_mast_shaft', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.64 * S], [0, 0.64 * S]], 10), matSteel);
    radarMast.position.set(0.06 * S, 0, -0.14 * S);
    const radarBar = makeMesh('radar_dipole_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.055 * S, 0.08 * S, 0.014 * S, 2, 2.4)), matTrim);
    radarBar.position.set(0.06 * S, 0.66 * S, -0.14 * S);

    const snorkelMast = makeMesh('snorkel_mast', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.48 * S], [0.072 * S, 0.54 * S], [0.066 * S, 0.60 * S], [0, 0.60 * S]], 10), matTrim);
    snorkelMast.position.set(-0.07 * S, 0, -0.28 * S);

    periscopeOff.add(scopeShaft, scopeHead, scopeLens, radarMast, radarBar, snorkelMast);

    // 6. Forward VLS Missile Bay (Structure Knob — Recessed Silos + Articulated Clamshell Hatches)
    const deckTopY = L.hullCenterY + L.rHull * 0.96;
    if (hasVlsBay) {
        const vlsWell = makeMesh('vls_launch_well', makeRecessedPanel(L.vlsW, 0.14 * S, L.vlsLen, 0.05 * S, 0.10 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
        vlsWell.position.set(0, deckTopY - 0.05 * S, L.vlsCenterZ);
        fuselagePivot.add(vlsWell);

        const siloGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.11 * S], [0.076 * S, 0.11 * S], [0.076 * S, 0.02 * S], [0, 0.02 * S]], 12);
        const coneGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.056 * S, 0.055 * S], [0.024 * S, 0.098 * S], [0, 0.11 * S]], 10);
        const ringGeo = new THREE.TorusGeometry(0.084 * S, 0.01 * S, 6, 12);
        ringGeo.rotateX(Math.PI * 0.5);

        let siloIdx = 0;
        for (const sx of [-0.14 * S, 0.14 * S]) {
            for (const sz of [-0.20 * S, 0.20 * S]) {
                siloIdx++;
                const silo = makeMesh(`vls_silo_tube_${siloIdx}`, siloGeo, matSteel);
                silo.position.set(sx, deckTopY - 0.11 * S, L.vlsCenterZ + sz);
                const nose = makeMesh(`vls_missile_nose_${siloIdx}`, coneGeo, matWarhead);
                nose.position.set(sx, deckTopY - 0.09 * S, L.vlsCenterZ + sz);
                const ring = makeMesh(`vls_silo_ring_${siloIdx}`, ringGeo, matLight, false);
                ring.position.set(sx, deckTopY - 0.008 * S, L.vlsCenterZ + sz);
                fuselagePivot.add(silo, nose, ring);
            }
        }
        siloGeo.dispose();
        coneGeo.dispose();
        ringGeo.dispose();

        const hatchAngle = openAmount * (Math.PI * 0.58);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hPivot = markNamedPart(mountPivotAtLocal(`vls_hatch_${tag}_pivot`, fuselagePivot, [sgn * (L.vlsW * 0.46), deckTopY + 0.022 * S, L.vlsCenterZ], {
                role: 'bay_door', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-110, 0] : [0, 110] }
            }));
            const hOff = makeOffsetGroup(hPivot, `vls_hatch_${tag}_offset`, { rot: [0, 0, -sgn * hatchAngle] });
            const doorW = L.vlsW * 0.45;
            const doorMesh = makeMesh(`vls_hatch_door_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(doorW, 0.036 * S, L.vlsLen * 0.90, 0.008 * S, 2, 2.4)), matHullUpper);
            doorMesh.position.set(-sgn * (doorW * 0.5), 0.012 * S, 0);
            const hingeBar = makeMesh(`vls_hatch_hinge_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, L.vlsLen * 0.72, 0.008 * S, 1, 2.4), matSteel);
            hingeBar.position.set(0, 0.006 * S, 0);
            hOff.add(doorMesh, hingeBar);
        }
    }

    // 7. Deck Escape Hatches, Cleats & Asymmetric Starboard Towed-Array Sonar Conduit
    const hatchBaseGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.05 * S], [0.15 * S, 0.08 * S], [0, 0.085 * S]], 14);
    const aftHatch = makeMesh('aft_escape_hatch', hatchBaseGeo, matSteel);
    aftHatch.position.set(0, deckTopY - 0.02 * S, -L.halfL * 0.30);
    const aftWheel = makeMesh('aft_hatch_wheel', new THREE.TorusGeometry(0.075 * S, 0.014 * S, 6, 12), matTrim);
    aftWheel.rotation.x = Math.PI * 0.5;
    aftWheel.position.set(0, deckTopY + 0.08 * S, -L.halfL * 0.30);
    fuselagePivot.add(aftHatch, aftWheel);
    hatchBaseGeo.dispose();

    mountSurfaceDecal('aft_rescue_stencil', deckMesh, matHatchDecal, [0.46 * S, 0.46 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S,
        offsetUV: [0, L.halfL * 0.30 + 0.36 * S], conformToSurface: 'auto', parent: fuselagePivot
    });

    for (const [idx, cz] of [L.halfL * 0.36, -L.halfL * 0.48].entries()) {
        for (const sgn of [-1, 1]) {
            const cleat = makeMesh(`deck_cleat_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.05 * S, 0.14 * S, 0.012 * S, 1, 2.4), matTrim);
            cleat.position.set(sgn * 0.24 * S, deckTopY + 0.01 * S, cz);
            fuselagePivot.add(cleat);
        }
    }

    // Asymmetric Hero Detail 2: Starboard (-X) Towed-Array Sonar Conduit & Aft Bell
    const conduitZ0 = -L.halfL * 0.68;
    const conduitZ1 = L.halfL * 0.18;
    makeStrutBetween('towed_sonar_conduit', [-L.rHull * 0.86, L.hullCenterY + 0.22 * S, conduitZ0], [-L.rHull * 0.88, L.hullCenterY + 0.24 * S, conduitZ1], 0.048 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
    for (const [ci, cz] of [conduitZ0 + 0.22 * S, (conduitZ0 + conduitZ1) * 0.5, conduitZ1 - 0.18 * S].entries()) {
        const clampMesh = makeMesh(`sonar_conduit_clamp_${ci + 1}`, makeRoundedBox(0.14 * S, 0.11 * S, 0.08 * S, 0.014 * S, 1, 2.4), matSteel);
        clampMesh.position.set(-L.rHull * 0.82, L.hullCenterY + 0.23 * S, cz);
        fuselagePivot.add(clampMesh);
    }
    const bellGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.068 * S, 0.08 * S], [0.048 * S, 0.18 * S], [0, 0.18 * S]], 10);
    bellGeo.rotateX(Math.PI * 0.5);
    const sonarBell = makeMesh('towed_sonar_aft_bell', bellGeo, matSteel);
    sonarBell.position.set(-L.rHull * 0.85, L.hullCenterY + 0.22 * S, conduitZ0 - 0.14 * S);
    fuselagePivot.add(sonarBell);
    bellGeo.dispose();

    // 8. Stern Cruciform Stabilizers, Articulated Rudder & Shrouded Pump-Jet Propulsor
    const vStabStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.72 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.052 * S, chord: 0.40 * S }
    ];
    for (const [sgn, tag] of [[1, 'upper'], [-1, 'lower']]) {
        const vPath = [[0, L.hullCenterY + sgn * 0.18 * S, L.stabZ], [0, L.hullCenterY + sgn * 0.86 * S, L.stabZ - 0.14 * S]];
        const vGeo = makeLoftSurface(vPath, vStabStations, { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`stern_vstab_${tag}`, vGeo, matHullUpper));
        vGeo.dispose();
    }

    const hStabStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.095 * S, chord: 0.64 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.36 * S }
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hPath = [[sgn * 0.18 * S, L.hullCenterY, L.stabZ], [sgn * 0.88 * S, L.hullCenterY, L.stabZ - 0.12 * S]];
        const hGeo = makeLoftSurface(hPath, hStabStations, { tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        const endplate = makeMesh(`stern_endplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.24 * S, 0.42 * S, 0.008 * S, 1, 2.4)), matTrim);
        endplate.position.set(sgn * 0.88 * S, L.hullCenterY, L.stabZ - 0.12 * S);
        fuselagePivot.add(makeMesh(`stern_hstab_${tag}`, hGeo, matHullUpper), endplate);
        hGeo.dispose();
    }

    const wakeBeacon = makeMesh('stern_wake_beacon', makeRoundedBox(0.042 * S, 0.055 * S, 0.065 * S, 0.01 * S, 1, 2.6), matLight, false);
    wakeBeacon.position.set(0, L.hullCenterY + 0.84 * S, L.stabZ - 0.34 * S);
    fuselagePivot.add(wakeBeacon);

    // Articulated Vertical Rudder (Yaw around Y)
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullCenterY, L.stabZ - 0.36 * S], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-32, 32] }
    }));
    const rudderBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.56 * S, 0.22 * S, 0.012 * S, 2, 2.4));
    for (const [sgn, tag] of [[1, 'upper'], [-1, 'lower']]) {
        const blade = makeMesh(`rudder_blade_${tag}`, rudderBladeGeo, matHullLower);
        blade.position.set(0, sgn * 0.54 * S, -0.09 * S);
        rudderPivot.add(blade);
    }
    rudderBladeGeo.dispose();

    // Pump-Jet Ring Shroud + 4 Stator Struts
    const shroudProfile = [
        [L.rShroud - 0.055 * S, -0.18 * S],
        [L.rShroud + 0.025 * S, -0.14 * S],
        [L.rShroud + 0.038 * S, 0.02 * S],
        [L.rShroud + 0.015 * S, 0.18 * S],
        [L.rShroud - 0.042 * S, 0.18 * S],
        [L.rShroud - 0.055 * S, 0.0],
        [L.rShroud - 0.055 * S, -0.18 * S]
    ];
    const shroudGeo = makeLatheProfile(shroudProfile, lodSeg(22, 14), null, 34);
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroudMesh = markNamedPart(makeMesh('pumpjet_shroud', shroudGeo, matTrim));
    shroudMesh.position.set(0, L.hullCenterY, L.sternZ - 0.06 * S);
    fuselagePivot.add(shroudMesh);
    shroudGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const pA = [Math.cos(ang) * 0.14 * S, L.hullCenterY + Math.sin(ang) * 0.14 * S, L.sternZ + 0.08 * S];
        const pB = [Math.cos(ang) * (L.rShroud - 0.02 * S), L.hullCenterY + Math.sin(ang) * (L.rShroud - 0.02 * S), L.sternZ + 0.04 * S];
        makeStrutBetween(`pumpjet_stator_${i + 1}`, pA, pB, 0.022 * S, matSteel, { embed: 0.025 * S, parent: fuselagePivot });
    }

    // Articulated 7-Blade Skewed Bronze Propeller (Centered Spin around Z)
    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.hullCenterY, L.sternZ - 0.06 * S], {
        role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 140, spinAxis: 'z' }
    }));
    const hubGeo = makeLatheProfile([[0, -0.22 * S], [0.068 * S, -0.14 * S], [0.105 * S, 0.0], [0.105 * S, 0.16 * S], [0, 0.16 * S]], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub_cone', hubGeo, matBronze));
    hubGeo.dispose();

    const bladePts = [[0, 0], [0.075 * S, 0.05 * S], [0.095 * S, 0.19 * S], [0.045 * S, L.rProp], [-0.032 * S, L.rProp * 0.88], [-0.045 * S, 0.12 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.022 * S, 0.005 * S, { cornerRadius: 0.012 * S, bevelSegments: 1 });
    for (let i = 0; i < 7; i++) {
        const bGroup = new THREE.Group();
        bGroup.rotation.z = (i / 7) * Math.PI * 2;
        const blade = makeMesh(`propeller_blade_${i + 1}`, bladeGeo, matBronze);
        blade.position.set(0, 0.055 * S, -0.01 * S);
        blade.rotation.y = 0.58;
        bGroup.add(blade);
        propPivot.add(bGroup);
    }
    bladeGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0, L.sailTopY - 0.34 * S, L.sailZ + 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', fuselagePivot, [0, L.hullCenterY + 0.05 * S, L.halfL + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', propPivot, [0, 0, -0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(hullMesh, { name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addAutoCollider(sailMesh, { name: 'col_sub_sail', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.length.toFixed(4)),
            cabinClearance: Number((L.sailTopY - L.hullTopY).toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}