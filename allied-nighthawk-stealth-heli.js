// Asset: allied_nighthawk_stealth_heli | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Faceted Allied stealth transport/gunship helicopter with 5-blade main rotor, Fenestron tail,
// retractable tricycle gear, articulated chin autocannon, and openable cockpit/troop hatches.

export const meta = {
    id: 'allied_nighthawk_stealth_heli',
    name: 'Allied Nighthawk Stealth Heli',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'articulated_turret', 'retractable_gear'],
    sceneTags: ['aircraft', 'helicopter', 'stealth', 'military', 'allied', 'gunship', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nighthawk_cobalt', options: ['nighthawk_cobalt', 'black_ops_stealth', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.2 },
        hasWeaponPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nighthawk Assault', values: { colorway: 'nighthawk_cobalt', accentColor: '', rotorSpan: 5.6, hasWeaponPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon', values: { colorway: 'arctic_recon', accentColor: '', rotorSpan: 4.8, hasWeaponPods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Gunship Open', values: { colorway: 'nighthawk_cobalt', accentColor: '', rotorSpan: 6.4, hasWeaponPods: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Black-Ops', values: { colorway: 'black_ops_stealth', accentColor: '#00E5FF', rotorSpan: 5.8, hasWeaponPods: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Transport Open', values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', rotorSpan: 5.4, hasWeaponPods: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['allied_prism_tank', 'allied_harrier_jumpjet', 'military_helipad_beacon', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildVehicleWheel,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nighthawk_cobalt', 'black_ops_stealth', 'arctic_recon'], 'nighthawk_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpanVal = clamp(options.rotorSpan, 4.8, 6.4, 5.6);
    const hasWeaponPods = options.hasWeaponPods !== undefined ? Boolean(options.hasWeaponPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan: rotorSpanVal, hasWeaponPods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nighthawk_cobalt: {
            hull: '#363E4A', trim: '#222831', stripe: '#2558B0', metal: '#7D8896',
            blade: '#262B33', glass: '#6FC4E8', light: '#00E5FF', decalBg: '#1C232E', decalFg: '#DCE8F5'
        },
        black_ops_stealth: {
            hull: '#232830', trim: '#171B21', stripe: '#3B4657', metal: '#626C7A',
            blade: '#1B1F26', glass: '#4DA6CC', light: '#00E5FF', decalBg: '#14181F', decalFg: '#8CC8E8'
        },
        arctic_recon: {
            hull: '#C6D2DC', trim: '#384352', stripe: '#2F6FD6', metal: '#8F9BA8',
            blade: '#2A313B', glass: '#7BC8EA', light: '#FF9E2C', decalBg: '#273140', decalFg: '#F0F6FC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nighthawk_cobalt;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rotorSpan: rotorSpanVal * S,
        rRotor: rotorSpanVal * 0.5 * S,
        rWheel: 0.24 * S,
        tireW: 0.16 * S,
        bellyY: 0.62 * S,
        beltlineY: 1.44 * S,
        cockpitFrontZ: 1.88 * S,
        cockpitRearZ: 0.44 * S,
        cockpitW: 0.96 * S,
        fuselageHalfW: 0.86 * S,
        noseZ: 2.86 * S,
        tailTipZ: -3.86 * S,
        mastZ: -0.22 * S,
        mastTopY: 2.28 * S,
        tailFinZ: -3.44 * S,
        tailFinBaseY: 1.08 * S,
        tailFinTopY: 2.34 * S,
        rTailShroud: 0.44 * S,
        noseGearZ: 1.56 * S,
        mainGearZ: -0.58 * S,
        mainGearX: 0.82 * S,
        chinGunZ: 2.24 * S,
        doorFrontZ: 0.22 * S,
        doorRearZ: -0.82 * S,
        stubWingZ: -0.28 * S,
        stubWingSpan: 1.62 * S
    });

    const matHull = makeMat('mat_nh_hull', 'primary_surface', {
        color: pal.hull, roughness: Math.max(0.46, roleProfile.roughnessLadder.armorOrPaint + 0.14),
        metalness: 0.22, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_nh_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matStripe = makeMat('mat_nh_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.44, metalness: 0.18
    });
    const matMetal = makeMat('mat_nh_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_nh_chrome', 'metal_hardware', {
        color: '#CFD8E2', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBlade = makeMat('mat_nh_blade', 'secondary_trim', {
        color: pal.blade, roughness: 0.62, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_nh_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_nh_rim', 'metal_hardware', {
        color: '#8894A2', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotorDisc = makeMat('mat_nh_brake', 'metal_hardware', {
        color: '#5B636E', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_nh_caliper', 'primary_surface', {
        color: pal.stripe, roughness: 0.34, metalness: 0.24, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_nh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.24,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_nh_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.08,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_nh_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.16, metalness: 0.06,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nh_nav_green', 'emissive_core', {
        color: '#2EE87A', roughness: 0.16, metalness: 0.06,
        emissive: '#2EE87A', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#2EE87A', dayEmissiveIntensity: 0.26,
        nightEmissive: '#2EE87A', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiverySide = makeCanvasDecal('mat_nh_decal_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.16, w - 32, h * 0.16);
        ctx.fillStyle = pal.decalFg;
        ctx.beginPath();
        const cx = 78; const cy = h * 0.56; const r = 34;
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? r : r * 0.44;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.decalFg;
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NH-07', 132, h * 0.52, w - 156);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('ALLIED STEALTH', 134, h * 0.78, w - 156);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.12 });

    const matLiveryTail = makeCanvasDecal('mat_nh_decal_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalFg;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.68);
        ctx.lineTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.86, h * 0.68);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.76);
        ctx.lineTo(w * 0.50, h * 0.42);
        ctx.lineTo(w * 0.74, h * 0.76);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.decalFg;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.50, h * 0.88, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nighthawk_cobalt;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_nh_hull) matByName.mat_nh_hull.color.set(p.hull);
        if (matByName.mat_nh_trim) matByName.mat_nh_trim.color.set(p.trim);
        if (matByName.mat_nh_stripe) matByName.mat_nh_stripe.color.set(p.stripe);
        if (matByName.mat_nh_metal) matByName.mat_nh_metal.color.set(p.metal);
        if (matByName.mat_nh_blade) matByName.mat_nh_blade.color.set(p.blade);
        if (matByName.mat_nh_caliper) matByName.mat_nh_caliper.color.set(p.stripe);
        if (matByName.mat_nh_glass) matByName.mat_nh_glass.color.set(p.glass);
        if (matByName.mat_nh_light) {
            matByName.mat_nh_light.color.set(lx);
            setDayEmissive(matByName.mat_nh_light, lx, 0.32);
            setNightEmissive(matByName.mat_nh_light, lx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    const sTailTip = makeFuselageCockpitSection(0.11 * S, 1.24 * S, null, 0.96 * S, 0.04 * S, { closed: true, crownY: 1.28 * S, chineY: 1.08 * S, bellyWidthRatio: 0.58 });
    const sTailMid = makeFuselageCockpitSection(0.24 * S, 1.38 * S, null, 0.88 * S, 0.08 * S, { closed: true, crownY: 1.44 * S, chineY: 1.12 * S, bellyWidthRatio: 0.62 });
    const sAftTransition = makeFuselageCockpitSection(0.68 * S, 1.52 * S, null, L.bellyY + 0.06 * S, 0.24 * S, { closed: true, crownY: 1.62 * S, chineY: 1.06 * S, bellyWidthRatio: 0.68 });
    const sCabinMid = makeFuselageCockpitSection(L.fuselageHalfW, 1.56 * S, null, L.bellyY, 0.36 * S, { closed: true, crownY: 1.66 * S, chineY: 1.04 * S, bellyWidthRatio: 0.72 });
    const sRearBulkhead = makeFuselageCockpitSection(L.fuselageHalfW * 0.96, L.beltlineY + 0.04 * S, null, L.bellyY, L.cockpitW * 0.5, { closed: true, crownY: L.beltlineY + 0.14 * S, chineY: 1.02 * S, bellyWidthRatio: 0.70 });
    const sBayRear = makeFuselageCockpitSection(L.fuselageHalfW * 0.94, L.beltlineY, L.beltlineY - 0.42 * S, L.bellyY, L.cockpitW * 0.5, { chineY: 1.02 * S, sillWidth: 0.11 * S, bellyWidthRatio: 0.68 });
    const sBayMid = makeFuselageCockpitSection(L.fuselageHalfW * 0.86, L.beltlineY - 0.02 * S, L.beltlineY - 0.42 * S, L.bellyY + 0.02 * S, L.cockpitW * 0.48, { chineY: 1.00 * S, sillWidth: 0.10 * S, bellyWidthRatio: 0.64 });
    const sBayFront = makeFuselageCockpitSection(L.fuselageHalfW * 0.68, L.beltlineY - 0.06 * S, L.beltlineY - 0.40 * S, L.bellyY + 0.06 * S, L.cockpitW * 0.42, { chineY: 0.98 * S, sillWidth: 0.09 * S, bellyWidthRatio: 0.60 });
    const sFrontBulkhead = makeFuselageCockpitSection(L.fuselageHalfW * 0.64, L.beltlineY - 0.08 * S, null, L.bellyY + 0.07 * S, L.cockpitW * 0.36, { closed: true, crownY: L.beltlineY - 0.02 * S, chineY: 0.98 * S, bellyWidthRatio: 0.58 });
    const sNoseMid = makeFuselageCockpitSection(0.42 * S, 1.24 * S, null, L.bellyY + 0.14 * S, 0.14 * S, { closed: true, crownY: 1.28 * S, chineY: 0.96 * S, bellyWidthRatio: 0.52 });
    const sNoseTip = makeFuselageCockpitSection(0.14 * S, 1.06 * S, null, 0.86 * S, 0.04 * S, { closed: true, crownY: 1.08 * S, chineY: 0.94 * S, bellyWidthRatio: 0.46 });

    const hullPts = [
        [0, 0, L.tailTipZ],
        [0, 0, -2.52 * S],
        [0, 0, -1.24 * S],
        [0, 0, -0.24 * S],
        [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ],
        [0, 0, (L.cockpitRearZ + L.cockpitFrontZ) * 0.5],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S],
        [0, 0, 2.42 * S],
        [0, 0, L.noseZ]
    ];
    const hullZMin = L.tailTipZ;
    const hullZSpan = L.noseZ - L.tailTipZ;
    const hullProfiles = [sTailTip, sTailMid, sAftTransition, sCabinMid, sRearBulkhead, sBayRear, sBayMid, sBayFront, sFrontBulkhead, sNoseMid, sNoseTip];
    const hullStations = hullPts.map((pt, idx) => ({
        t: (pt[2] - hullZMin) / hullZSpan,
        profile: hullProfiles[idx],
        scaleX: 1,
        scaleY: 1
    }));
    const fuselageGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPts, hullStations, {
        tubularSeg: lodSeg(30, 18), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: false
    }), 0.12);
    const fuselageMesh = markNamedPart(makeMesh('nighthawk_fuselage', fuselageGeo, matHull));
    fuselagePivot.add(fuselageMesh);
    fuselageGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 1.56 * S, -1.36 * S], [0, 1.62 * S, -0.22 * S], [0, 1.56 * S, 0.40 * S]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.34 * S },
            { t: 0.58, profile: 'd_trim', scaleX: 0.34 * S, scaleY: 0.56 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.42 * S }
        ],
        { tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(12, 8), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    ), 0.10);
    const dorsalCowling = markNamedPart(makeMesh('dorsal_engine_cowling', spineGeo, matTrim));
    fuselagePivot.add(dorsalCowling);
    spineGeo.dispose();

    const mastHousingGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.22 * S, 0.18 * S], [0.16 * S, 0.34 * S], [0.11 * S, 0.42 * S], [0, 0.42 * S]
    ], lodSeg(12, 8));
    const mastHousing = makeMesh('rotor_mast_housing', mastHousingGeo, matTrim);
    mastHousing.position.set(0, 1.84 * S, L.mastZ);
    fuselagePivot.add(mastHousing);
    mastHousingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`engine_intake_${tag}`, makeRecessedPanel(0.14 * S, 0.26 * S, 0.56 * S, 0.028 * S, 0.065 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * 0.52 * S, 1.68 * S, 0.04 * S);
        fuselagePivot.add(intake);

        const exhaust = makeMesh(`stealth_exhaust_${tag}`, makeRecessedPanel(0.16 * S, 0.20 * S, 0.46 * S, 0.026 * S, 0.075 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matMetal);
        exhaust.position.set(sgn * 0.44 * S, 1.64 * S, -0.92 * S);
        fuselagePivot.add(exhaust);

        const exhaustCore = makeMesh(`exhaust_glow_${tag}`, makeRoundedBox(0.03 * S, 0.10 * S, 0.28 * S, 0.008 * S, 1, 2.4), matLight, false);
        exhaustCore.position.set(sgn * 0.49 * S, 1.64 * S, -0.92 * S);
        fuselagePivot.add(exhaustCore);

        const sponson = makeMesh(`troop_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.46 * S, 1.48 * S, 0.032 * S, 2, 2.4)), matHull);
        sponson.position.set(sgn * (L.fuselageHalfW - 0.04 * S), 0.94 * S, -0.32 * S);
        fuselagePivot.add(sponson);

        const stripeBand = makeMesh(`allied_stripe_${tag}`, makeRoundedBox(0.03 * S, 0.12 * S, 1.32 * S, 0.008 * S, 1, 2.5), matStripe);
        stripeBand.position.set(sgn * (L.fuselageHalfW + 0.078 * S), 1.06 * S, -0.32 * S);
        fuselagePivot.add(stripeBand);

        const bayRecess = makeMesh(`troop_bay_recess_${tag}`, makeRecessedPanel(0.18 * S, 0.50 * S, L.doorFrontZ - L.doorRearZ, 0.032 * S, 0.14 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        bayRecess.position.set(sgn * (L.fuselageHalfW + 0.01 * S), 1.18 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        fuselagePivot.add(bayRecess);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, fuselagePivot, [sgn * (L.fuselageHalfW + 0.08 * S), 1.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], {
            role: 'troop_hatch', axes: ['z'], limitsDeg: { z: sgn > 0 ? [0, 72] : [-72, 0] }, defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, 0, sgn * openAmount * 1.12] });
        const doorPanel = makeMesh(`troop_door_panel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.48 * S, (L.doorFrontZ - L.doorRearZ) - 0.04 * S, 0.014 * S, 2, 2.5)), matHull);
        doorPanel.position.set(0, -0.23 * S, 0);
        const doorWin = makeMesh(`troop_door_glass_${tag}`, makeRoundedBox(0.074 * S, 0.16 * S, 0.44 * S, 0.010 * S, 1, 2.4), matGlass, false);
        doorWin.position.set(0, -0.14 * S, 0);
        doorHost.add(doorPanel, doorWin);

        mountSurfaceDecal(`decal_sponson_${tag}`, sponson, matLiverySide, [0.96 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
        });
    }

    const cockpit = buildAircraftCockpit('nighthawk_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: 0.42 * S, hudColor: lightHex
    }, { trim: matTrim, interior: matTrim, dark: matBlade, accent: matStripe, glass: matGlass, body: matHull });

    const canopy = buildVehicleCanopy('nighthawk_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matHull, body: matHull });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.10 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const noseSensorPod = makeMesh('nose_flir_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.22 * S, 0.34 * S, 0.024 * S, 2, 2.4)), matTrim);
    noseSensorPod.position.set(0, 0.96 * S, L.noseZ - 0.06 * S);
    const noseLensGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.082 * S, 0.04 * S], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 10);
    noseLensGeo.rotateX(Math.PI * 0.5);
    const noseLens = makeMesh('nose_flir_lens', noseLensGeo, matLight, false);
    noseLens.position.set(0, 0.96 * S, L.noseZ + 0.10 * S);
    fuselagePivot.add(noseSensorPod, noseLens);
    noseLensGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.bellyY + 0.06 * S, L.chinGunZ], {
        role: 'chin_turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-110, 110] }
    }));
    const turretBaseGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.18 * S, -0.08 * S], [0.14 * S, -0.12 * S], [0, -0.12 * S]], 10);
    turretPivot.add(makeMesh('chin_turret_ring', turretBaseGeo, matTrim));
    turretBaseGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.11 * S, 0.04 * S], {
        role: 'chin_turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 42] }
    }));
    const gunCradle = makeMesh('chin_gun_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.16 * S, 0.36 * S, 0.020 * S, 2, 2.4)), matHull);
    gunCradle.position.set(0, -0.02 * S, 0.12 * S);
    barrelPitchPivot.add(gunCradle);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, -0.02 * S, 0.28 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.08 * S, 0] }
    }));
    const barrelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.54 * S], [0.028 * S, 0.56 * S], [0.028 * S, 0.62 * S], [0, 0.62 * S]], 8);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const b = makeMesh(`chin_barrel_${i + 1}`, barrelGeo, matMetal);
        b.position.set(Math.cos(ang) * 0.032 * S, Math.sin(ang) * 0.032 * S, -0.02 * S);
        recoilPivot.add(b);
    }
    barrelGeo.dispose();
    const clampRingGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.05 * S], [0, 0.05 * S]], 10);
    clampRingGeo.rotateX(Math.PI * 0.5);
    const clampRing = makeMesh('chin_barrel_clamp', clampRingGeo, matTrim);
    clampRing.position.set(0, 0, 0.36 * S);
    recoilPivot.add(clampRing);
    clampRingGeo.dispose();

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.mastTopY, L.mastZ], {
        role: 'main_rotor', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'y' }
    }));
    const hubCapGeo = makeLatheProfile([
        [0, -0.08 * S], [0.14 * S, -0.08 * S], [0.28 * S, 0.0], [0.24 * S, 0.10 * S], [0.12 * S, 0.16 * S], [0, 0.18 * S]
    ], lodSeg(12, 8));
    rotorMainPivot.add(makeMesh('main_rotor_hub', hubCapGeo, matTrim));
    hubCapGeo.dispose();

    const singleBladeGeo = makeLoftSurface(
        [[0.20 * S, 0.02 * S, 0], [L.rRotor * 0.78, 0.01 * S, 0], [L.rRotor, -0.02 * S, -0.10 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.048 * S, chord: 0.24 * S },
            { t: 0.78, profile: 'airfoil', thickness: 0.038 * S, chord: 0.26 * S },
            { t: 1, profile: 'airfoil', thickness: 0.022 * S, chord: 0.16 * S }
        ],
        { tubularSeg: lodSeg(10, 6), radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const bladeCount = 5;
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i * Math.PI * 2) / bladeCount;
        const bWrap = makeGroup(`main_blade_arm_${i + 1}`);
        bWrap.rotation.y = ang;
        const yoke = makeMesh(`rotor_yoke_${i + 1}`, makeRoundedBox(0.24 * S, 0.065 * S, 0.10 * S, 0.012 * S, 1, 2.4), matMetal);
        yoke.position.set(0.18 * S, 0.02 * S, 0);
        const blade = makeMesh(`main_rotor_blade_${i + 1}`, singleBladeGeo, matBlade);
        const tipStripe = makeMesh(`blade_tip_stripe_${i + 1}`, makeRoundedBox(0.14 * S, 0.028 * S, 0.18 * S, 0.005 * S, 1, 2.4), matStripe);
        tipStripe.position.set(L.rRotor * 0.88, 0.005 * S, -0.04 * S);
        bWrap.add(yoke, blade, tipStripe);
        rotorMainPivot.add(bWrap);
    }
    singleBladeGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, L.tailFinBaseY - 0.14 * S, L.tailFinZ + 0.14 * S], [0, L.tailFinTopY, L.tailFinZ - 0.34 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.18 * S, chord: 1.06 * S },
            { t: 1, profile: 'airfoil', thickness: 0.10 * S, chord: 0.56 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ), 0.10);
    const tailFin = markNamedPart(makeMesh('stealth_tail_fin', finGeo, matHull));
    fuselagePivot.add(tailFin);
    finGeo.dispose();

    mountSurfaceDecal('decal_tail_l', tailFin, matLiveryTail, [0.34 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [-0.08 * S, 0.24 * S]
    });
    mountSurfaceDecal('decal_tail_r', tailFin, matLiveryTail, [0.34 * S, 0.34 * S], {
        face: '-x', surfaceOffset: 0.006 * S, conformToSurface: 'auto', offsetUV: [0.08 * S, 0.24 * S]
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            [[0, L.tailFinTopY - 0.10 * S, L.tailFinZ - 0.24 * S], [sgn * 0.86 * S, L.tailFinTopY - 0.16 * S, L.tailFinZ - 0.42 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.44 * S },
                { t: 1, profile: 'airfoil', thickness: 0.036 * S, chord: 0.26 * S }
            ],
            { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        ), 0.08);
        fuselagePivot.add(makeMesh(`tail_stabilizer_${tag}`, stabGeo, matHull));
        stabGeo.dispose();
    }

    const shroudGeo = new THREE.TorusGeometry(L.rTailShroud, 0.075 * S, 8, lodSeg(18, 12));
    shroudGeo.rotateY(Math.PI * 0.5);
    const tailShroud = markNamedPart(makeMesh('fenestron_shroud', shroudGeo, matTrim));
    tailShroud.position.set(0, L.tailFinBaseY + 0.12 * S, L.tailFinZ + 0.02 * S);
    fuselagePivot.add(tailShroud);
    shroudGeo.dispose();

    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [0, L.tailFinBaseY + 0.12 * S, L.tailFinZ + 0.02 * S], {
        role: 'tail_rotor', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));
    const tailHubGeo = makeLatheProfile([[0, -0.07 * S], [0.09 * S, -0.06 * S], [0.09 * S, 0.06 * S], [0, 0.07 * S]], 10);
    tailHubGeo.rotateZ(-Math.PI * 0.5);
    rotorTailPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matMetal));
    tailHubGeo.dispose();
    const tailBladeGeo = makeRoundedBox(0.022 * S, L.rTailShroud * 0.72, 0.085 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const tbWrap = makeGroup(`tail_blade_arm_${i + 1}`);
        tbWrap.rotation.x = ang;
        const tb = makeMesh(`tail_rotor_blade_${i + 1}`, tailBladeGeo, matBlade);
        tb.position.set(0, L.rTailShroud * 0.44, 0);
        tb.rotation.y = 0.28;
        tbWrap.add(tb);
        rotorTailPivot.add(tbWrap);
    }
    tailBladeGeo.dispose();

    const tailStrobe = makeMesh('tail_nav_strobe', makeRoundedBox(0.06 * S, 0.09 * S, 0.08 * S, 0.012 * S, 1, 2.5), matLight, false);
    tailStrobe.position.set(0, L.tailFinTopY + 0.02 * S, L.tailFinZ - 0.46 * S);
    fuselagePivot.add(tailStrobe);

    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.04 * S, L.noseGearZ], {
        role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [-92, 0] }
    }));
    makeStrutBetween('nose_gear_oleo', [0, 0.02 * S, 0], [0, L.rWheel - (L.bellyY + 0.04 * S) + 0.14 * S, 0], [0.042 * S, 0.032 * S], matChrome, { parent: gearFrontPivot, embed: 0.02 * S });
    makeStrutBetween('nose_gear_brace', [0, 0.0 * S, -0.20 * S], [0, L.rWheel - (L.bellyY + 0.04 * S) + 0.20 * S, 0], 0.022 * S, matTrim, { parent: gearFrontPivot, embed: 0.02 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`nose_gear_fork_${sgn > 0 ? 'l' : 'r'}`, [0, L.rWheel - (L.bellyY + 0.04 * S) + 0.16 * S, 0], [sgn * 0.11 * S, L.rWheel - (L.bellyY + 0.04 * S), 0], 0.020 * S, matMetal, { parent: gearFrontPivot, embed: 0.018 * S });
    }
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, L.rWheel - (L.bellyY + 0.04 * S), 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheel * 0.88, tireW: L.tireW * 0.85, side: 'l' }, {
        tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * 0.62 * S, L.bellyY + 0.06 * S, L.mainGearZ], {
            role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [-88, 0] }
        }));
        const relWheelX = sgn * (L.mainGearX - 0.62 * S);
        const relWheelY = L.rWheel - (L.bellyY + 0.06 * S);
        makeStrutBetween(`main_gear_strut_${side}`, [0, 0.02 * S, 0], [relWheelX - sgn * 0.10 * S, relWheelY + 0.04 * S, 0], [0.048 * S, 0.036 * S], matChrome, { parent: gearPivot, embed: 0.025 * S });
        makeStrutBetween(`main_gear_drag_${side}`, [0, 0.0 * S, -0.26 * S], [relWheelX - sgn * 0.10 * S, relWheelY + 0.10 * S, 0], 0.026 * S, matTrim, { parent: gearPivot, embed: 0.02 * S });
        makeStrutBetween(`main_gear_axle_${side}`, [relWheelX - sgn * 0.12 * S, relWheelY, 0], [relWheelX, relWheelY, 0], 0.034 * S, matMetal, { parent: gearPivot, embed: 0.02 * S });

        const gearDoor = makeMesh(`gear_bay_door_${side}`, makeRoundedBox(0.03 * S, 0.24 * S, 0.44 * S, 0.008 * S, 1, 2.4), matHull);
        gearDoor.position.set(sgn * 0.04 * S, -0.10 * S, -0.02 * S);
        gearDoor.rotation.z = sgn * 0.22;
        gearPivot.add(gearDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [relWheelX, relWheelY, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, {
            tire: matTire, rim: matRim, rotor: matRotorDisc, caliper: matCaliper
        });
    }

    if (hasWeaponPods) {
        const missileGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.042 * S, 0.72 * S], [0.024 * S, 0.86 * S], [0, 0.90 * S]
        ], 8);
        missileGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingGeo = bakeConvexEdgeHighlight(makeLoftSurface(
                [[sgn * (L.fuselageHalfW - 0.16 * S), 1.48 * S, L.stubWingZ], [sgn * L.stubWingSpan, 1.38 * S, L.stubWingZ - 0.26 * S]],
                [
                    { t: 0, profile: 'airfoil', thickness: 0.14 * S, chord: 0.86 * S },
                    { t: 1, profile: 'airfoil', thickness: 0.07 * S, chord: 0.46 * S }
                ],
                { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
            ), 0.10);
            fuselagePivot.add(makeMesh(`stub_wing_${tag}`, wingGeo, matHull));
            wingGeo.dispose();

            const podX = sgn * (L.stubWingSpan - 0.28 * S);
            const podY = 1.22 * S;
            const pylon = makeMesh(`weapon_pylon_${tag}`, makeRoundedBox(0.08 * S, 0.22 * S, 0.44 * S, 0.012 * S, 1, 2.4), matTrim);
            pylon.position.set(podX, 1.34 * S, L.stubWingZ - 0.14 * S);
            fuselagePivot.add(pylon);

            const podBody = makeMesh(`missile_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.82 * S, 0.026 * S, 2, 2.4)), matTrim);
            podBody.position.set(podX, podY, L.stubWingZ - 0.12 * S);
            fuselagePivot.add(podBody);

            for (const [mx, my] of [[-0.065 * S, 0.055 * S], [0.065 * S, 0.055 * S], [-0.065 * S, -0.055 * S], [0.065 * S, -0.055 * S]]) {
                const msl = makeMesh(`agm_missile_${tag}`, missileGeo, matMetal);
                msl.position.set(podX + mx, podY + my, L.stubWingZ - 0.44 * S);
                fuselagePivot.add(msl);
            }

            const navPod = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.06 * S, 0.055 * S, 0.22 * S, 0.010 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
            navPod.position.set(sgn * (L.stubWingSpan + 0.01 * S), 1.38 * S, L.stubWingZ - 0.26 * S);
            fuselagePivot.add(navPod);
        }
        missileGeo.dispose();
    }

    const satcomPts = [[0, 0], [0.16 * S, 0], [0.08 * S, 0.22 * S], [-0.04 * S, 0.22 * S]];
    const satcomBlade = makeMesh('asym_satcom_antenna', makeBeveledExtrude(satcomPts, 0.028 * S, 0.006 * S, { axis: 'x' }), matTrim);
    satcomBlade.position.set(-0.22 * S, 1.78 * S, -1.06 * S);
    fuselagePivot.add(satcomBlade);

    const pitotTube = makeStrutBetween('asym_pitot_probe', [0.46 * S, 1.06 * S, 2.16 * S], [0.56 * S, 1.06 * S, 2.52 * S], [0.016 * S, 0.008 * S], matChrome, { parent: fuselagePivot, embed: 0.03 * S });
    pitotTube.name = 'asym_pitot_probe';

    const chaffBox = makeMesh('asym_chaff_dispenser', makeRecessedPanel(0.07 * S, 0.16 * S, 0.34 * S, 0.016 * S, 0.03 * S, 0.006 * S, { upAxis: '+x' }), matMetal);
    chaffBox.position.set(0.32 * S, 1.18 * S, -2.08 * S);
    fuselagePivot.add(chaffBox);

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.62 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.48 * S, 1.64 * S, -1.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.48 * S, 1.64 * S, -1.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_heli_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.12 * S, 0.42 * S], halfExtents: [L.fuselageHalfW + 0.12 * S, 0.82 * S, 2.32 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_tailboom', type: 'box', parentNode: fuselagePivot,
        center: [0, 1.38 * S, -2.62 * S], halfExtents: [0.36 * S, 0.64 * S, 1.32 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_heli_rotor_disc', type: 'box', parentNode: rotorMainPivot,
        center: [0, 0.04 * S, 0], halfExtents: [L.rRotor, 0.14 * S, L.rRotor], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.rotorSpan.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}