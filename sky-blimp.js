// Asset: sky_blimp | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Airship

export const meta = {
    id: 'sky_blimp',
    name: 'Sky Patrol Blimp',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'spinning_propellers', 'advertising_billboard'],
    sceneTags: ['blimp', 'airship', 'dirigible', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_airlines', options: ['royal_airlines', 'crimson_express', 'night_patrol'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        envelopeLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        hasSideBillboard: { type: 'boolean', group: 'structure', default: true },
        hasSearchlight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Sky Patrol', values: { colorway: 'royal_airlines', accentColor: '', envelopeLength: 6.4, hasSideBillboard: true, hasSearchlight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout', values: { colorway: 'crimson_express', accentColor: '', envelopeLength: 5.6, hasSideBillboard: false, hasSearchlight: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cruiser', values: { colorway: 'royal_airlines', accentColor: '#FF9E2C', envelopeLength: 7.4, hasSideBillboard: true, hasSearchlight: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Searchlight', values: { colorway: 'night_patrol', accentColor: '#00E5FF', envelopeLength: 6.7, hasSideBillboard: true, hasSearchlight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Express', values: { colorway: 'crimson_express', accentColor: '#FFBE0B', envelopeLength: 6.1, hasSideBillboard: false, hasSearchlight: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['airport_control_tower', 'sky_hangar_dock', 'propeller_biplane', 'ground_fuel_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_airlines', 'crimson_express', 'night_patrol'], 'royal_airlines');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const envelopeLength = clamp(options.envelopeLength, 5.6, 7.4, 6.4);
    const hasSideBillboard = options.hasSideBillboard !== undefined ? Boolean(options.hasSideBillboard) : true;
    const hasSearchlight = options.hasSearchlight !== undefined ? Boolean(options.hasSearchlight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, envelopeLength, hasSideBillboard, hasSearchlight, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_airlines: { hull: '#EEF5FB', stripe: '#2F6FD6', gondola: '#25334A', trim: '#3A414A', brass: '#D4A24C', accent: '#FF9E2C', billBg: '#1E3A6D' },
        crimson_express: { hull: '#FFF6E5', stripe: '#C93B4B', gondola: '#3E272B', trim: '#2E333B', brass: '#D4A24C', accent: '#FFBE0B', billBg: '#7A1F2B' },
        night_patrol: { hull: '#384354', stripe: '#1E2530', gondola: '#1B2028', trim: '#2A313D', brass: '#B8C4D0', accent: '#00E5FF', billBg: '#122133' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_airlines;
    const accentHex = resolveHex(accentColor, pal.accent);

    const envLen = envelopeLength * S;
    const rEnv = 1.46 * S;
    const rWheel = 0.24 * S;
    const gondolaBotY = 0.34 * S;
    const gondolaH = 1.02 * S;
    const gondolaTopY = gondolaBotY + gondolaH;
    const envCenterY = gondolaTopY + rEnv + 0.14 * S;

    const L = strictLayout({
        S, envLen, halfLen: envLen * 0.5, rEnv, envCenterY,
        gondolaBotY, gondolaH, gondolaTopY,
        gondolaW: 1.10 * S, gondolaL: 2.38 * S, gondolaZ: 0.24 * S,
        rWheel, tireW: 0.18 * S,
        nacelleX: 0.94 * S, nacelleY: gondolaBotY + 0.44 * S, nacelleZ: -0.34 * S, rNacelle: 0.20 * S, nacelleLen: 0.68 * S,
        rSpinner: 0.08 * S, propBladeLen: 0.42 * S,
        finZ: -envLen * 0.33, finSpan: 1.18 * S, finRootChord: 1.38 * S, finTipChord: 0.62 * S,
        hasSideBillboard: hasSideBillboard ? 1 : 0,
        hasSearchlight: hasSearchlight ? 1 : 0
    });

    const matHull = makeMat('mat_blimp_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.04, microKind: 'cloth_fold', normalScale: 0.32, weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_blimp_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.35
    });
    const matGondola = makeMat('mat_blimp_gondola', 'primary_surface', {
        color: pal.gondola, roughness: 0.26, metalness: 0.20, hdrClearcoat: 0.65, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_blimp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_blimp_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_blimp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matProp = makeMat('mat_blimp_prop', 'metal_hardware', {
        color: '#2E333B', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_z'
    });
    const matTire = makeMat('mat_blimp_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_blimp_rim', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matLeather = makeMat('mat_blimp_leather', 'wood_natural', {
        color: '#5A3A22', roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_blimp_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matGlowAccent = makeMat('mat_blimp_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.05,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28, nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.35, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#28E070', roughness: 0.14, metalness: 0.05,
        emissive: '#28E070', emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: '#28E070', dayEmissiveIntensity: 0.35, nightEmissive: '#28E070', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matSearchBeam = makeMat('mat_search_lens', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.75, nightUseAccent: false
    });

    const matBillboardDecal = makeCanvasDecal('mat_blimp_billboard', (ctx, w, h) => {
        ctx.fillStyle = pal.billBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = accentHex;
        ctx.fillRect(28, 34, w - 56, 12);
        ctx.fillRect(28, h - 46, w - 56, 12);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SKY PATROL', w * 0.5, h * 0.44, w - 72);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('AIRSHIP UNIT • 01', w * 0.5, h * 0.70, w - 96);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.05, transparent: false,
        emissive: accentHex, emissiveIntensity: nightMode ? 0.55 : 0.05,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.05, nightEmissive: accentHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matTailBadge = makeCanvasDecal('mat_tail_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.06, clipCircle: true });

    const matDashDecal = makeCanvasDecal('mat_gondola_dash', (ctx, w, h) => {
        ctx.fillStyle = '#141A22';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 4; i++) {
            const cx = 74 + i * 120;
            ctx.strokeStyle = '#6E7C8E';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(cx, 128, 42, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#1D2938';
            ctx.fill();
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(cx, 128);
            ctx.lineTo(cx + 22, 102);
            ctx.stroke();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ALT 1200M  HDG 090', w * 0.5, 42, w - 40);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: '#6ED4FF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#6ED4FF', dayEmissiveIntensity: 0.35, nightEmissive: '#6ED4FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_airlines;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_blimp_hull) matByName.mat_blimp_hull.color.set(p.hull);
        if (matByName.mat_blimp_stripe) matByName.mat_blimp_stripe.color.set(p.stripe);
        if (matByName.mat_blimp_gondola) matByName.mat_blimp_gondola.color.set(p.gondola);
        if (matByName.mat_blimp_brass) matByName.mat_blimp_brass.color.set(p.brass);
        if (matByName.mat_blimp_glow) {
            matByName.mat_blimp_glow.color.set(ax);
            setDayEmissive(matByName.mat_blimp_glow, ax, 0.28);
            setNightEmissive(matByName.mat_blimp_glow, ax, 1.55);
        }
        if (matByName.mat_blimp_billboard) {
            setDayEmissive(matByName.mat_blimp_billboard, ax, 0.05);
            setNightEmissive(matByName.mat_blimp_billboard, ax, 0.55);
        }
    });

    const evalEnvRadiusAtZ = (z) => {
        const u = clamp((z + L.halfLen) / L.envLen, 0, 1, 0.5);
        const noseWeight = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.84)), 0.78);
        return Math.max(0.02 * S, L.rEnv * noseWeight);
    };

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-15, 15] }
    }));

    const envPairs = [[0, -L.halfLen]];
    const envSteps = 22;
    for (let i = 1; i < envSteps; i++) {
        const u = i / envSteps;
        const z = -L.halfLen + u * L.envLen;
        envPairs.push([evalEnvRadiusAtZ(z), z]);
    }
    envPairs.push([0, L.halfLen]);
    const envGeo = makeLatheProfile(envPairs, lodSeg(30, 18));
    envGeo.rotateX(Math.PI * 0.5);
    const envelopeMesh = markNamedPart(makeMesh('envelope_hull', envGeo, matHull));
    envelopeMesh.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(envelopeMesh);
    envGeo.dispose();

    const bandZList = [L.envLen * 0.28, 0.0, -L.envLen * 0.24];
    for (let i = 0; i < bandZList.length; i++) {
        const bz = bandZList[i];
        const rBand = evalEnvRadiusAtZ(bz);
        const bandGeo = new THREE.TorusGeometry(rBand + 0.008 * S, 0.036 * S, 8, lodSeg(28, 16));
        const bandMesh = makeMesh(`envelope_girth_band_${i}`, bandGeo, i === 1 ? matStripe : matBrass);
        bandMesh.position.set(0, L.envCenterY, bz);
        fuselagePivot.add(bandMesh);
        bandGeo.dispose();
    }

    const noseConeGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0.04 * S], [0.16 * S, 0.16 * S], [0.06 * S, 0.28 * S], [0, 0.30 * S]
    ], lodSeg(16, 10));
    noseConeGeo.rotateX(Math.PI * 0.5);
    const noseCone = markNamedPart(makeMesh('nose_mooring_cone', noseConeGeo, matBrass));
    noseCone.position.set(0, L.envCenterY, L.halfLen - 0.14 * S);
    const noseRingGeo = new THREE.TorusGeometry(0.075 * S, 0.018 * S, 6, 12);
    const noseRing = makeMesh('nose_mooring_ring', noseRingGeo, matSteel);
    noseRing.position.set(0, L.envCenterY, L.halfLen + 0.16 * S);
    fuselagePivot.add(noseCone, noseRing);
    noseConeGeo.dispose();
    noseRingGeo.dispose();

    const tailCapGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0.05 * S], [0.12 * S, 0.20 * S], [0, 0.24 * S]
    ], lodSeg(14, 10));
    tailCapGeo.rotateX(-Math.PI * 0.5);
    const tailCap = makeMesh('tail_cone_cap', tailCapGeo, matTrim);
    tailCap.position.set(0, L.envCenterY, -L.halfLen + 0.12 * S);
    const tailStrobe = makeMesh('tail_strobe_light', makeRoundedBox(0.08 * S, 0.08 * S, 0.10 * S, 0.025 * S, 1, 2.4), matGlowAccent, false);
    tailStrobe.position.set(0, L.envCenterY, -L.halfLen - 0.10 * S);
    fuselagePivot.add(tailCap, tailStrobe);
    tailCapGeo.dispose();

    const dorsalSpineGeo = makeLoftSurface(
        [[0, 0, L.envLen * 0.22], [0, 0, 0], [0, 0, -L.envLen * 0.26]],
        [
            { t: 0, profile: 'd_trim', scaleX: 0.09 * S, scaleY: 0.14 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.20 * S },
            { t: 1, profile: 'd_trim', scaleX: 0.08 * S, scaleY: 0.12 * S }
        ],
        { normalHint: [0, 1, 0], binormalHint: [1, 0, 0], tubularSeg: 10, radialSeg: 10 }
    );
    const dorsalSpine = makeMesh('dorsal_spine_ridge', dorsalSpineGeo, matStripe);
    dorsalSpine.position.set(0, L.envCenterY + L.rEnv - 0.04 * S, 0);
    fuselagePivot.add(dorsalSpine);
    dorsalSpineGeo.dispose();

    const rTailEnv = evalEnvRadiusAtZ(L.finZ);
    const vFinGeo = makeLoftSurface(
        [[0, rTailEnv - 0.18 * S, L.finZ], [0, rTailEnv + L.finSpan, L.finZ - 0.34 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.14 * S, chord: L.finRootChord },
            { t: 1, profile: 'airfoil', thickness: 0.07 * S, chord: L.finTipChord }
        ],
        { normalHint: [1, 0, 0], binormalHint: [0, 0, 1], tubularSeg: 6, radialSeg: 12 }
    );
    const dorsalFin = markNamedPart(makeMesh('tail_fin_dorsal', vFinGeo, matStripe));
    dorsalFin.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(dorsalFin);

    const ventralFinGeo = makeLoftSurface(
        [[0, -(rTailEnv - 0.18 * S), L.finZ], [0, -(rTailEnv + L.finSpan * 0.72), L.finZ - 0.26 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.14 * S, chord: L.finRootChord * 0.92 },
            { t: 1, profile: 'airfoil', thickness: 0.07 * S, chord: L.finTipChord * 0.85 }
        ],
        { normalHint: [1, 0, 0], binormalHint: [0, 0, 1], tubularSeg: 6, radialSeg: 12 }
    );
    const ventralFin = markNamedPart(makeMesh('tail_fin_ventral', ventralFinGeo, matStripe));
    ventralFin.position.set(0, L.envCenterY, 0);
    const tailSkidShoe = makeMesh('ventral_fin_skid_shoe', makeRoundedBox(0.11 * S, 0.08 * S, 0.44 * S, 0.02 * S, 2, 2.4), matTrim);
    tailSkidShoe.position.set(0, L.envCenterY - rTailEnv - L.finSpan * 0.72, L.finZ - 0.26 * S);
    fuselagePivot.add(ventralFin, tailSkidShoe);
    vFinGeo.dispose();
    ventralFinGeo.dispose();

    const badgeD = L.finTipChord * 0.54;
    mountSurfaceDecal('tail_badge_l', dorsalFin, matTailBadge, [badgeD, badgeD], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.08 * S, 0.08 * S]
    });
    mountSurfaceDecal('tail_badge_r', dorsalFin, matTailBadge, [badgeD, badgeD], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.08 * S, 0.08 * S]
    });

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.envCenterY + rTailEnv + L.finSpan * 0.45, L.finZ - 0.64 * S], {
        role: 'tail_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-0.22, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.065 * S, L.finSpan * 0.78, 0.30 * S, 0.018 * S, 2, 2.4), matHull);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderOffset.add(rudderBlade);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hFinGeo = makeLoftSurface(
            [[sgn * (rTailEnv - 0.18 * S), 0, L.finZ], [sgn * (rTailEnv + L.finSpan * 0.96), 0, L.finZ - 0.30 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.13 * S, chord: L.finRootChord * 0.96 },
                { t: 1, profile: 'airfoil', thickness: 0.065 * S, chord: L.finTipChord }
            ],
            { normalHint: [0, 1, 0], binormalHint: [0, 0, 1], tubularSeg: 6, radialSeg: 12 }
        );
        const hFin = markNamedPart(makeMesh(`tail_fin_${side}`, hFinGeo, matStripe));
        hFin.position.set(0, L.envCenterY, 0);
        fuselagePivot.add(hFin);
        hFinGeo.dispose();

        const navLight = makeMesh(`fin_nav_light_${side}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.14 * S, 0.02 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
        navLight.position.set(sgn * (rTailEnv + L.finSpan * 0.96), L.envCenterY, L.finZ - 0.16 * S);
        fuselagePivot.add(navLight);

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [sgn * (rTailEnv + L.finSpan * 0.44), L.envCenterY, L.finZ - 0.62 * S], {
            role: 'tail_elevator', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const elevOffset = makeOffsetGroup(elevPivot, `elevator_${side}_offset`, { rot: [0, sgn * 0.22, 0] });
        const elevBlade = makeMesh(`elevator_blade_${side}`, makeRoundedBox(L.finSpan * 0.72, 0.06 * S, 0.28 * S, 0.016 * S, 2, 2.4), matHull);
        elevBlade.position.set(0, 0, -0.13 * S);
        elevOffset.add(elevBlade);
    }

    const gondolaLowerH = L.gondolaH * 0.46;
    const gondolaHull = markNamedPart(makeMesh('gondola_lower_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW, gondolaLowerH, L.gondolaL, 0.12 * S, { segments: 3, smoothness: 2.35, taper: 1.12 })), matGondola));
    gondolaHull.position.set(0, L.gondolaBotY + gondolaLowerH * 0.5, L.gondolaZ);
    fuselagePivot.add(gondolaHull);

    const gondolaBellyKeel = makeMesh('gondola_belly_keel', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 0.54, 0.10 * S, L.gondolaL * 0.86, 0.03 * S, 2, 2.4)), matTrim);
    gondolaBellyKeel.position.set(0, L.gondolaBotY + 0.02 * S, L.gondolaZ);
    const gondolaNoseBumper = makeMesh('gondola_nose_bumper', makeRoundedBox(L.gondolaW * 0.74, 0.14 * S, 0.18 * S, 0.05 * S, 2, 2.4), matBrass);
    gondolaNoseBumper.position.set(0, L.gondolaBotY + gondolaLowerH * 0.56, L.gondolaZ + L.gondolaL * 0.5 + 0.02 * S);
    fuselagePivot.add(gondolaBellyKeel, gondolaNoseBumper);

    const aftBulkheadL = L.gondolaL * 0.34;
    const aftBulkhead = makeMesh('gondola_aft_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 0.98, L.gondolaH * 0.58, aftBulkheadL, 0.08 * S, 2, 2.4)), matGondola);
    aftBulkhead.position.set(0, L.gondolaBotY + gondolaLowerH + L.gondolaH * 0.25, L.gondolaZ - L.gondolaL * 0.5 + aftBulkheadL * 0.5 + 0.04 * S);
    fuselagePivot.add(aftBulkhead);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hatch = makeMesh(`gondola_service_hatch_${tag}`, makeRecessedPanel(0.06 * S, 0.34 * S, 0.44 * S, 0.024 * S, 0.028 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        hatch.position.set(sgn * (L.gondolaW * 0.50), L.gondolaBotY + gondolaLowerH + L.gondolaH * 0.24, L.gondolaZ - L.gondolaL * 0.30);
        fuselagePivot.add(hatch);
    }

    const gondolaRoof = markNamedPart(makeMesh('gondola_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 1.04, 0.13 * S, L.gondolaL * 0.96, 0.05 * S, 2, 2.4)), matGondola));
    gondolaRoof.position.set(0, L.gondolaTopY - 0.04 * S, L.gondolaZ);
    gondolaRoof.userData.aoOccluder = false;
    const envSaddle = makeMesh('envelope_suspension_saddle', makeRoundedBox(L.gondolaW * 0.72, 0.28 * S, L.gondolaL * 0.76, 0.06 * S, 2, 2.4), matTrim);
    envSaddle.position.set(0, L.gondolaTopY + 0.10 * S, L.gondolaZ);
    fuselagePivot.add(gondolaRoof, envSaddle);

    const sillY = L.gondolaBotY + gondolaLowerH - 0.02 * S;
    const roofBotY = L.gondolaTopY - 0.08 * S;
    const glassH = roofBotY - sillY + 0.04 * S;
    const glassMidY = (sillY + roofBotY) * 0.5;
    const frontWinZ = L.gondolaZ + L.gondolaL * 0.44;
    const midWinZ = L.gondolaZ + L.gondolaL * 0.14;
    const rearWinZ = L.gondolaZ - L.gondolaL * 0.14;

    const pillarCoords = [
        [L.gondolaW * 0.42, frontWinZ], [-L.gondolaW * 0.42, frontWinZ],
        [L.gondolaW * 0.46, midWinZ], [-L.gondolaW * 0.46, midWinZ],
        [L.gondolaW * 0.46, rearWinZ], [-L.gondolaW * 0.46, rearWinZ]
    ];
    for (let i = 0; i < pillarCoords.length; i++) {
        const [px, pz] = pillarCoords[i];
        makeStrutBetween(`gondola_window_pillar_${i}`, [px, sillY, pz], [px * 0.95, roofBotY, pz - (i < 2 ? 0.06 * S : 0)], 0.028 * S, matBrass, { embed: 0.025 * S, parent: fuselagePivot });
    }

    const frontGlass = makeMesh('gondola_windshield_glass', makeRoundedBox(L.gondolaW * 0.84, glassH, 0.025 * S, 0.008 * S, 1, 2.4), matGlass, false);
    frontGlass.position.set(0, glassMidY, frontWinZ - 0.02 * S);
    frontGlass.rotation.x = -0.10;
    frontGlass.userData.aoOccluder = false;
    fuselagePivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`gondola_side_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, glassH, frontWinZ - rearWinZ, 0.008 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * (L.gondolaW * 0.46), glassMidY, (frontWinZ + rearWinZ) * 0.5);
        sideGlass.userData.aoOccluder = false;
        fuselagePivot.add(sideGlass);
    }

    const seatY = L.gondolaBotY + 0.24 * S;
    const seatZ = L.gondolaZ + 0.28 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cushion = makeMesh(`pilot_seat_cushion_${tag}`, makeRoundedBox(0.32 * S, 0.12 * S, 0.34 * S, 0.035 * S, 2, 2.4), matLeather);
        cushion.position.set(sgn * 0.24 * S, seatY, seatZ);
        const backrest = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.30 * S, 0.42 * S, 0.10 * S, 0.03 * S, 2, 2.4), matLeather);
        backrest.position.set(sgn * 0.24 * S, seatY + 0.22 * S, seatZ - 0.14 * S);
        backrest.rotation.x = -0.14;
        fuselagePivot.add(cushion, backrest);
    }

    const dashConsole = makeMesh('gondola_dash_console', makeRoundedBox(L.gondolaW * 0.80, 0.22 * S, 0.26 * S, 0.03 * S, 2, 2.4), matTrim);
    dashConsole.position.set(0, sillY + 0.04 * S, frontWinZ - 0.22 * S);
    const dashScreen = makeMesh('gondola_dash_screen', makeRoundedBox(L.gondolaW * 0.68, 0.14 * S, 0.02 * S, 0.005 * S, 1, 2.4), matDashDecal, false);
    dashScreen.position.set(0, sillY + 0.08 * S, frontWinZ - 0.35 * S);
    dashScreen.rotation.x = -0.35;
    const yokeStem = makeStrutBetween('pilot_yoke_stem', [0.24 * S, sillY - 0.04 * S, frontWinZ - 0.22 * S], [0.24 * S, sillY + 0.08 * S, frontWinZ - 0.42 * S], 0.022 * S, matSteel, { parent: fuselagePivot });
    const yokeBar = makeMesh('pilot_yoke_bar', makeRoundedBox(0.24 * S, 0.045 * S, 0.04 * S, 0.014 * S, 1, 2.4), matBrass);
    yokeBar.position.set(0.24 * S, sillY + 0.08 * S, frontWinZ - 0.42 * S);
    fuselagePivot.add(dashConsole, dashScreen, yokeBar);

    const rigAnchorsZ = [L.gondolaZ + 0.72 * S, L.gondolaZ + 0.16 * S, L.gondolaZ - 0.42 * S, L.gondolaZ - 0.88 * S];
    for (let i = 0; i < rigAnchorsZ.length; i++) {
        const rz = rigAnchorsZ[i];
        const envZ = rz * 1.32;
        const rLocal = evalEnvRadiusAtZ(envZ);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `rigging_cable_${i}_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.gondolaW * 0.48), L.gondolaTopY - 0.04 * S, rz],
                [sgn * (rLocal * 0.72), L.envCenterY - rLocal * 0.66, envZ],
                0.016 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot }
            );
        }
    }

    const ladderBar = makeMesh('port_boarding_step', makeRoundedBox(0.14 * S, 0.04 * S, 0.42 * S, 0.012 * S, 1, 2.4), matSteel);
    ladderBar.position.set(L.gondolaW * 0.56, L.gondolaBotY + 0.10 * S, L.gondolaZ + 0.08 * S);
    makeStrutBetween('port_step_brace_f', [L.gondolaW * 0.46, L.gondolaBotY + 0.24 * S, L.gondolaZ + 0.24 * S], [L.gondolaW * 0.58, L.gondolaBotY + 0.10 * S, L.gondolaZ + 0.24 * S], 0.016 * S, matTrim, { parent: fuselagePivot });
    makeStrutBetween('port_step_brace_r', [L.gondolaW * 0.46, L.gondolaBotY + 0.24 * S, L.gondolaZ - 0.08 * S], [L.gondolaW * 0.58, L.gondolaBotY + 0.10 * S, L.gondolaZ - 0.08 * S], 0.016 * S, matTrim, { parent: fuselagePivot });
    fuselagePivot.add(ladderBar);

    const valveBox = makeMesh('starboard_gas_manifold', makeRoundedBox(0.12 * S, 0.22 * S, 0.30 * S, 0.025 * S, 2, 2.4), matBrass);
    valveBox.position.set(-L.gondolaW * 0.52, L.gondolaBotY + gondolaLowerH + 0.16 * S, L.gondolaZ - 0.52 * S);
    makeStrutBetween('starboard_gas_pipe', [-L.gondolaW * 0.52, L.gondolaBotY + gondolaLowerH + 0.24 * S, L.gondolaZ - 0.52 * S], [-0.48 * S, L.envCenterY - L.rEnv + 0.12 * S, L.gondolaZ - 0.62 * S], 0.028 * S, matBrass, { embed: 0.03 * S, parent: fuselagePivot });
    fuselagePivot.add(valveBox);

    const nacelleGeo = makeLatheProfile([
        [0, 0], [L.rNacelle * 0.72, 0.04 * S], [L.rNacelle, 0.18 * S],
        [L.rNacelle * 0.96, L.nacelleLen * 0.74], [L.rNacelle * 0.66, L.nacelleLen], [0, L.nacelleLen]
    ], lodSeg(16, 10));
    nacelleGeo.rotateX(Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([
        [0, 0], [L.rSpinner, 0.03 * S], [L.rSpinner * 0.78, 0.12 * S], [0, 0.20 * S]
    ], lodSeg(12, 8));
    spinnerGeo.rotateX(-Math.PI * 0.5);

    const bladePts = [
        [-0.028 * S, 0], [0.028 * S, 0],
        [0.056 * S, L.propBladeLen * 0.62], [0.036 * S, L.propBladeLen],
        [-0.036 * S, L.propBladeLen], [-0.048 * S, L.propBladeLen * 0.55]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`nacelle_pylon_main_${side}`, [sgn * (L.gondolaW * 0.44), L.nacelleY + 0.06 * S, L.nacelleZ], [sgn * L.nacelleX, L.nacelleY, L.nacelleZ], 0.052 * S, matSteel, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween(`nacelle_pylon_brace_${side}`, [sgn * (L.gondolaW * 0.44), L.gondolaTopY - 0.10 * S, L.nacelleZ + 0.14 * S], [sgn * L.nacelleX, L.nacelleY + 0.04 * S, L.nacelleZ + 0.08 * S], 0.028 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });

        const nac = markNamedPart(makeMesh(`engine_nacelle_${side}`, nacelleGeo, matGondola));
        nac.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ - L.nacelleLen * 0.5);
        const intakeRingGeo = new THREE.TorusGeometry(L.rNacelle * 0.72, 0.024 * S, 6, 14);
        const intakeRing = makeMesh(`nacelle_intake_ring_${side}`, intakeRingGeo, matBrass);
        intakeRing.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ + L.nacelleLen * 0.48);
        fuselagePivot.add(nac, intakeRing);
        intakeRingGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${side}_pivot`, fuselagePivot, [sgn * L.nacelleX, L.nacelleY, L.nacelleZ - L.nacelleLen * 0.5 - 0.04 * S], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 420, spinAxis: 'z' }
        }));
        const spinner = makeMesh(`prop_spinner_${side}`, spinnerGeo, matBrass);
        rotorPivot.add(spinner);

        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const bladeHolder = makeOffsetGroup(rotorPivot, `prop_blade_holder_${side}_${b}`, { rot: [0, 0, ang] });
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matProp);
            blade.rotation.y = sgn * 0.28;
            bladeHolder.add(blade);
        }

        addSocket(`thruster_fx_${side}`, rotorPivot, [0, 0, -0.24 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nacelleGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();

    const wheelZ = L.gondolaZ + 0.36 * S;
    makeStrutBetween('gear_strut_l', [0.16 * S, L.gondolaBotY + 0.04 * S, wheelZ], [0.12 * S, L.rWheel, wheelZ], 0.032 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot });
    makeStrutBetween('gear_strut_r', [-0.16 * S, L.gondolaBotY + 0.04 * S, wheelZ], [-0.12 * S, L.rWheel, wheelZ], 0.032 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot });
    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_main_pivot', fuselagePivot, [0, L.rWheel, wheelZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('landing_wheel_main', wheelPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matSteel, caliper: matBrass
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidX = sgn * 0.44 * S;
        const skid = makeMesh(`landing_skid_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 1.38 * S, 0.025 * S, 2, 2.4), matTrim);
        skid.position.set(skidX, 0.035 * S, L.gondolaZ - 0.24 * S);
        fuselagePivot.add(skid);
        makeStrutBetween(`skid_leg_f_${tag}`, [sgn * 0.36 * S, L.gondolaBotY + 0.04 * S, L.gondolaZ + 0.12 * S], [skidX, 0.04 * S, L.gondolaZ + 0.22 * S], 0.028 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot });
        makeStrutBetween(`skid_leg_r_${tag}`, [sgn * 0.36 * S, L.gondolaBotY + 0.04 * S, L.gondolaZ - 0.62 * S], [skidX, 0.04 * S, L.gondolaZ - 0.70 * S], 0.028 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot });
    }

    if (hasSideBillboard) {
        const billW = L.envLen * 0.36;
        const billH = 0.72 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.rEnv + 0.09 * S);
            const boardFrame = markNamedPart(makeMesh(`side_billboard_frame_${tag}`, makeRoundedBox(0.09 * S, billH, billW, 0.022 * S, 2, 2.4), matTrim));
            boardFrame.position.set(bx, L.envCenterY - 0.04 * S, 0.10 * S);
            fuselagePivot.add(boardFrame);

            mountSurfaceDecal(`side_billboard_art_${tag}`, boardFrame, matBillboardDecal, [billW * 0.90, billH * 0.86], {
                face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });

            for (const zOff of [-billW * 0.36, billW * 0.36]) {
                makeStrutBetween(`billboard_mount_${tag}_${zOff > 0 ? 'f' : 'r'}`, [sgn * (L.rEnv - 0.14 * S), L.envCenterY - 0.04 * S, 0.10 * S + zOff], [bx, L.envCenterY - 0.04 * S, 0.10 * S + zOff], 0.026 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot });
            }
        }
    }

    if (hasSearchlight) {
        const searchPivot = markNamedPart(mountPivotAtLocal('searchlight_pivot', fuselagePivot, [0, L.gondolaBotY - 0.02 * S, L.gondolaZ + L.gondolaL * 0.42], {
            role: 'searchlight_gimbal', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-40, 20], y: [-60, 60] }
        }));
        const yoke = makeMesh('searchlight_yoke', makeRoundedBox(0.24 * S, 0.14 * S, 0.12 * S, 0.02 * S, 2, 2.4), matSteel);
        yoke.position.set(0, -0.04 * S, 0);
        const lampHousing = makeMesh('searchlight_housing', makeRoundedBox(0.18 * S, 0.16 * S, 0.22 * S, 0.05 * S, 2, 2.4), matTrim);
        lampHousing.position.set(0, -0.10 * S, 0.04 * S);
        const lampLens = makeMesh('searchlight_lens', makeRoundedBox(0.13 * S, 0.11 * S, 0.03 * S, 0.025 * S, 1, 2.4), matSearchBeam, false);
        lampLens.position.set(0, -0.10 * S, 0.15 * S);
        searchPivot.add(yoke, lampHousing, lampLens);

        const mastX = 0.24 * S;
        const mastBaseY = L.envCenterY + L.rEnv * 0.94;
        const mastZ = 0.72 * S;
        makeStrutBetween('dorsal_radar_mast', [mastX, mastBaseY - 0.10 * S, mastZ], [mastX, mastBaseY + 0.42 * S, mastZ], 0.024 * S, matSteel, { embed: 0.02 * S, parent: fuselagePivot });
        const beacon = makeMesh('dorsal_beacon_light', makeRoundedBox(0.10 * S, 0.10 * S, 0.10 * S, 0.035 * S, 1, 2.4), matGlowAccent, false);
        beacon.position.set(mastX, mastBaseY + 0.46 * S, mastZ);
        fuselagePivot.add(beacon);
    }

    addSocket('driver_seat', fuselagePivot, [0.24 * S, seatY + 0.08 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });

    addCollider({
        name: 'col_blimp_envelope', type: 'capsule', parentNode: fuselagePivot,
        center: [0, L.envCenterY, 0], radius: L.rEnv * 0.94, height: L.envLen * 0.92, axis: 'z', layer: 'vehicle'
    });
    addCollider({
        name: 'col_blimp_gondola', type: 'box', parentNode: fuselagePivot,
        center: [0, L.gondolaBotY + L.gondolaH * 0.5, L.gondolaZ],
        halfExtents: [L.gondolaW * 0.56, (L.gondolaTopY) * 0.5, L.gondolaL * 0.54], layer: 'vehicle'
    });
    addCollider({
        name: 'col_blimp_empennage', type: 'box', parentNode: fuselagePivot,
        center: [0, L.envCenterY, L.finZ - 0.20 * S],
        halfExtents: [rTailEnv + L.finSpan * 0.92, rTailEnv + L.finSpan * 0.92, L.finRootChord * 0.55], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.envLen.toFixed(4)),
            cabinClearance: Number(L.gondolaBotY.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}