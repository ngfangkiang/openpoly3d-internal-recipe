// Asset: ui_trophy_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Vinyl Chibi Studio Quality
// Primary: Sculpted Lathe Chalice + Strap Handles | Secondary: Plinth & Plaque | Tertiary: Floating Crown Star & Orbit Halo

export const meta = {
    id: 'ui_trophy_icon',
    name: '3D Trophy Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'award_trophy'],
    sceneTags: ['ui', 'icon', 'trophy', 'award', 'champion', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'champion_gold', options: ['champion_gold', 'saas_cobalt', 'emerald_pro', 'rose_platinum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Champion Gold Trophy', values: { colorway: 'champion_gold', accentColor: '', cupWidth: 1.0, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Floating Cup', values: { colorway: 'saas_cobalt', accentColor: '', cupWidth: 0.88, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Chalice', values: { colorway: 'champion_gold', accentColor: '#FF9E2C', cupWidth: 1.15, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Neon Award', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', cupWidth: 1.05, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Desk Trophy', values: { colorway: 'rose_platinum', accentColor: '#FF3B6B', cupWidth: 0.95, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['ui_medal_ribbon_icon', 'ui_crown_badge_icon', 'ui_star_rating_icon', 'ui_leaderboard_podium'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['champion_gold', 'saas_cobalt', 'emerald_pro', 'rose_platinum'], 'champion_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupWidth = clamp(options.cupWidth, 0.85, 1.18, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cupWidth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        champion_gold: { gold: '#E5B24C', trim: '#C88D2E', enamel: '#C93B4B', plinth: '#2B2420', velvet: '#7A222E', glow: '#FFBE3B' },
        saas_cobalt: { gold: '#DCE4EC', trim: '#2F6FD6', enamel: '#1E3A6E', plinth: '#222834', velvet: '#1D468A', glow: '#00E5FF' },
        emerald_pro: { gold: '#E2C98A', trim: '#3B8C5A', enamel: '#1F5C3B', plinth: '#222C28', velvet: '#24593C', glow: '#3FB950' },
        rose_platinum: { gold: '#E8C5C0', trim: '#B87872', enamel: '#4A3248', plinth: '#2A232B', velvet: '#6B344D', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.champion_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.16 * S : 0;
    const stepH = hasPedestal ? 0.042 * S : 0;
    const footBaseY = plinthH + stepH;
    const baseH = 0.095 * S;
    const stemH = 0.21 * S;
    const cupY0 = footBaseY + baseH + stemH - 0.02 * S;
    const cupH = 0.50 * S;
    const cupW = S * cupWidth;

    const L = strictLayout({
        S,
        plinthW: 0.66 * S,
        plinthH,
        plinthD: 0.54 * S,
        stepH,
        footBaseY,
        baseH,
        stemH,
        cupY0,
        cupH,
        cupW,
        cupMidY: cupY0 + cupH * 0.52,
        cupTopY: cupY0 + cupH,
        crownY: cupY0 + cupH + 0.13 * S,
        rOrbit: (0.42 * cupWidth + 0.05) * S,
        rRingTube: 0.018 * S,
        rStarOuter: 0.115 * S,
        rStarInner: 0.052 * S,
        rFrontStarOuter: 0.092 * S,
        rFrontStarInner: 0.042 * S
    });

    const matGold = makeMat('mat_trophy_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matTrim = makeMat('mat_trophy_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85
    });
    const matEnamel = makeMat('mat_trophy_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.44, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matPlinth = makeMat('mat_trophy_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matVelvet = makeMat('mat_trophy_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_trophy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.champion_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trophy_gold) matByName.mat_trophy_gold.color.set(p.gold);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_trophy_enamel) matByName.mat_trophy_enamel.color.set(p.enamel);
        if (matByName.mat_trophy_plinth) matByName.mat_trophy_plinth.color.set(p.plinth);
        if (matByName.mat_trophy_velvet) matByName.mat_trophy_velvet.color.set(p.velvet);
        if (matByName.mat_trophy_glow) {
            matByName.mat_trophy_glow.color.set(g);
            setDayEmissive(matByName.mat_trophy_glow, g, 0.32);
            setNightEmissive(matByName.mat_trophy_glow, g, 1.45);
        }
    });

    const makeStarPoints = (rOuter, rInner) => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 + Math.PI / 2;
            const r = i % 2 === 0 ? rOuter : rInner;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const segLathe = lodSeg(24, 14);

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'trophy_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinth);

        const velvetStep = markNamedPart(makeMesh(
            'trophy_plinth_velvet',
            makeRoundedBox(L.plinthW - 0.09 * S, L.stepH + 0.016 * S, L.plinthD - 0.09 * S, 0.014 * S, 2, roleProfile.smoothness),
            matVelvet
        ));
        velvetStep.position.set(0, L.plinthH + L.stepH * 0.5 + 0.008 * S, 0);
        animGroup.add(velvetStep);

        const footGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.095 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`trophy_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'trophy_plaque_bezel',
            makeRoundedBox(0.35 * S, 0.098 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matGold
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_trophy_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14171F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CHAMPION #1', w * 0.5, h * 0.44, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w * 0.28, h * 0.72, w * 0.44, 12);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('trophy_plaque_face', plaqueBezel, matPlaque, [0.30 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh(
            'trophy_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.52, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S),
            matTrim
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 + 0.010 * S);
        animGroup.add(rearVent);
    }

    const baseLatheGeo = makeLatheProfile([
        [0, 0],
        [0.215 * S, 0],
        [0.220 * S, 0.026 * S],
        [0.195 * S, 0.050 * S],
        [0.165 * S, 0.074 * S],
        [0.130 * S, L.baseH],
        [0, L.baseH]
    ], segLathe);
    const cupBase = markNamedPart(makeMesh('trophy_cup_base', baseLatheGeo, matGold));
    cupBase.position.set(0, L.footBaseY - (hasPedestal ? 0.008 * S : 0), 0);
    animGroup.add(cupBase);

    const baseCollarGeo = makeLatheProfile([
        [0, 0],
        [0.188 * S, 0],
        [0.198 * S, 0.016 * S],
        [0.182 * S, 0.032 * S],
        [0, 0.032 * S]
    ], segLathe);
    const baseCollar = makeMesh('trophy_base_collar', baseCollarGeo, matEnamel);
    baseCollar.position.set(0, L.footBaseY + 0.032 * S, 0);
    animGroup.add(baseCollar);

    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.115 * S, 0],
        [0.082 * S, L.stemH * 0.28],
        [0.068 * S, L.stemH * 0.52],
        [0.088 * S, L.stemH * 0.78],
        [0.135 * S, L.stemH],
        [0, L.stemH]
    ], segLathe);
    const cupStem = markNamedPart(makeMesh('trophy_cup_stem', stemGeo, matTrim));
    cupStem.position.set(0, L.footBaseY + L.baseH - 0.014 * S, 0);
    animGroup.add(cupStem);

    const knopGeo = makeLatheProfile([
        [0, 0],
        [0.092 * S, 0.010 * S],
        [0.118 * S, 0.028 * S],
        [0.092 * S, 0.046 * S],
        [0, 0.056 * S]
    ], segLathe);
    const stemKnop = makeMesh('trophy_stem_knop', knopGeo, matGold);
    stemKnop.position.set(0, L.footBaseY + L.baseH + L.stemH * 0.36, 0);
    animGroup.add(stemKnop);

    const calyxGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0.008 * S],
        [0.175 * S, 0.028 * S],
        [0.155 * S, 0.046 * S],
        [0, 0.052 * S]
    ], segLathe);
    const stemCalyx = makeMesh('trophy_stem_calyx', calyxGeo, matEnamel);
    stemCalyx.position.set(0, L.cupY0 - 0.018 * S, 0);
    animGroup.add(stemCalyx);

    const cupGeo = makeLatheProfile([
        [0, 0],
        [0.105 * L.cupW, 0],
        [0.175 * L.cupW, 0.07 * L.cupH],
        [0.238 * L.cupW, 0.24 * L.cupH],
        [0.248 * L.cupW, 0.46 * L.cupH],
        [0.278 * L.cupW, 0.74 * L.cupH],
        [0.305 * L.cupW, 0.94 * L.cupH],
        [0.292 * L.cupW, 1.00 * L.cupH],
        [0.252 * L.cupW, 0.98 * L.cupH],
        [0.212 * L.cupW, 0.68 * L.cupH],
        [0.148 * L.cupW, 0.34 * L.cupH],
        [0.072 * L.cupW, 0.24 * L.cupH],
        [0, 0.24 * L.cupH]
    ], segLathe);
    const cupBody = markNamedPart(makeMesh('trophy_cup_body', cupGeo, matGold));
    cupBody.position.set(0, L.cupY0, 0);
    animGroup.add(cupBody);

    const rimGeo = new THREE.TorusGeometry(0.285 * L.cupW, 0.024 * S, 10, segLathe);
    const cupRim = markNamedPart(makeMesh('trophy_cup_rim', rimGeo, matTrim));
    cupRim.rotation.x = Math.PI * 0.5;
    cupRim.position.set(0, L.cupTopY - 0.012 * S, 0);
    animGroup.add(cupRim);

    const waistGeo = makeLatheProfile([
        [0, 0],
        [0.256 * L.cupW, 0.008 * S],
        [0.268 * L.cupW, 0.026 * S],
        [0.264 * L.cupW, 0.044 * S],
        [0, 0.052 * S]
    ], segLathe);
    const cupWaist = makeMesh('trophy_cup_waist_band', waistGeo, matEnamel);
    cupWaist.position.set(0, L.cupY0 + 0.42 * L.cupH, 0);
    animGroup.add(cupWaist);

    const innerDiscGeo = makeLatheProfile([
        [0, 0],
        [0.088 * L.cupW, 0],
        [0.078 * L.cupW, 0.022 * S],
        [0, 0.028 * S]
    ], lodSeg(16, 10));
    const innerWellGlow = makeMesh('trophy_inner_well_glow', innerDiscGeo, matGlow, false);
    innerWellGlow.position.set(0, L.cupY0 + 0.236 * L.cupH, 0);
    animGroup.add(innerWellGlow);

    const mountGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const handlePts = [
            [sx * 0.245 * L.cupW, L.cupY0 + 0.84 * L.cupH, 0],
            [sx * 0.375 * L.cupW, L.cupY0 + 0.90 * L.cupH, 0],
            [sx * 0.435 * L.cupW, L.cupY0 + 0.65 * L.cupH, 0],
            [sx * 0.355 * L.cupW, L.cupY0 + 0.36 * L.cupH, 0],
            [sx * 0.175 * L.cupW, L.cupY0 + 0.22 * L.cupH, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.028 * S, 0.032 * S, 0.030 * S, 0.026 * S, 0.024 * S], 18, 10, {
            profile: 'strap', aspect: 0.65, widthHint: [0, 0, 1], capEnds: true
        });
        const handleMesh = markNamedPart(makeMesh(`trophy_handle_${tag}`, handleGeo, matTrim));
        animGroup.add(handleMesh);

        const topMount = makeMesh(`trophy_handle_mount_top_${tag}`, mountGeo, matGold);
        topMount.position.set(sx * 0.285 * L.cupW, L.cupY0 + 0.84 * L.cupH, 0);
        const botMount = makeMesh(`trophy_handle_mount_bot_${tag}`, mountGeo, matGold);
        botMount.position.set(sx * 0.220 * L.cupW, L.cupY0 + 0.22 * L.cupH, 0);
        animGroup.add(topMount, botMount);
    }
    mountGeo.dispose();

    const shieldGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.132 * S, 0.018 * S],
        [0.115 * S, 0.034 * S],
        [0, 0.036 * S]
    ], lodSeg(20, 12));
    const frontShield = markNamedPart(makeMesh('trophy_front_medallion', shieldGeo, matEnamel));
    frontShield.rotation.x = Math.PI * 0.5;
    frontShield.position.set(0, L.cupMidY + 0.02 * S, 0.252 * L.cupW);
    animGroup.add(frontShield);

    const frontStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeStarPoints(L.rFrontStarOuter, L.rFrontStarInner),
        0.026 * S, 0.008 * S, { bevelSegments: 2, smoothBevel: true }
    ));
    const frontStar = markNamedPart(makeMesh('trophy_front_star', frontStarGeo, matGold));
    frontStar.position.set(0, L.cupMidY + 0.02 * S, 0.252 * L.cupW + 0.034 * S);
    animGroup.add(frontStar);

    const rearMedallion = makeMesh('trophy_rear_medallion', shieldGeo, matTrim);
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, L.cupMidY + 0.02 * S, -0.250 * L.cupW);
    animGroup.add(rearMedallion);

    const ribGeo = makeRoundedBox(0.024 * S, L.cupH * 0.44, 0.030 * S, 0.008 * S, 2, 2.4);
    for (const [idx, ox] of [-0.075 * L.cupW, 0, 0.075 * L.cupW].entries()) {
        const rib = makeMesh(`trophy_rear_flute_${idx + 1}`, ribGeo, matGold);
        const zCurve = Math.sqrt(Math.max(0.01, (0.252 * L.cupW) ** 2 - ox * ox));
        rib.position.set(ox, L.cupY0 + 0.56 * L.cupH, -zCurve + 0.004 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));
    const crownStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeStarPoints(L.rStarOuter, L.rStarInner),
        0.042 * S, 0.012 * S, { bevelSegments: 3, smoothBevel: true }
    ));
    const crownStar = markNamedPart(makeMesh('trophy_crown_star', crownStarGeo, matGold));
    crownStar.userData.allowFloat = true;
    const crownGem = makeMesh('trophy_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0))), matGlow, false);
    crownGem.scale.set(1, 1.15, 0.72);
    crownGem.userData.allowFloat = true;
    corePivot.add(crownStar, crownGem);

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cupMidY + 0.04 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTiltGroup = new THREE.Group();
        ringTiltGroup.name = 'trophy_orbit_tilt';
        ringTiltGroup.rotation.set(0.42, 0, -0.24);
        ringPivot.add(ringTiltGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, L.rRingTube, 8, lodSeg(28, 18));
        const ringMesh = markNamedPart(makeMesh('trophy_orbit_ring', ringGeo, matTrim));
        ringMesh.userData.allowFloat = true;
        ringTiltGroup.add(ringMesh);
        ringGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
        for (const sx of [-1, 1]) {
            const spark = makeMesh(`trophy_orbit_spark_${sx > 0 ? 'l' : 'r'}`, sparkGeo, matGlow, false);
            spark.position.set(sx * L.rOrbit, 0, 0);
            spark.userData.allowFloat = true;
            ringTiltGroup.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.crownY + 0.17 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_trophy_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}