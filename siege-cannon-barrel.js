// Asset: siege_cannon_barrel | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron/bronze siege cannon barrel on an iron-bound oak trunnion carriage & octagonal bastion plinth.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot) + turret_muzzle socket.

export const meta = {
    id: 'siege_cannon_barrel',
    name: 'Siege Cannon Barrel',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'barrel_elevation', 'recoil_slide', 'night_ember'],
    sceneTags: ['siege', 'cannon', 'barrel', 'artillery', 'medieval', 'turret', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_citadel', options: ['iron_citadel', 'royal_bronze', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.80, step: 0.15 },
        ringCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasShieldAndAmmo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Citadel Bombard', values: { colorway: 'iron_citadel', accentColor: '', barrelLength: 2.35, ringCount: 3, hasShieldAndAmmo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wall Culverin', values: { colorway: 'iron_citadel', accentColor: '', barrelLength: 1.95, ringCount: 2, hasShieldAndAmmo: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Bronze Cannon', values: { colorway: 'royal_bronze', accentColor: '', barrelLength: 2.80, ringCount: 5, hasShieldAndAmmo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Lit Siege Battery', values: { colorway: 'obsidian_siege', accentColor: '#FF6A1A', barrelLength: 2.35, ringCount: 4, hasShieldAndAmmo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Bronze Field Barrel', values: { colorway: 'royal_bronze', accentColor: '#FF9E2C', barrelLength: 2.50, ringCount: 4, hasShieldAndAmmo: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'golden_dungeon_arch_wall', 'stylized_treasure_chest', 'golden_armored_steed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_citadel', 'royal_bronze', 'obsidian_siege'], 'iron_citadel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.95, 2.80, 2.35);
    const ringCount = clampInt(options.ringCount, 2, 5, 3);
    const hasShieldAndAmmo = options.hasShieldAndAmmo !== undefined ? Boolean(options.hasShieldAndAmmo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, ringCount, hasShieldAndAmmo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_citadel: { barrel: '#3C434E', brass: '#D4A24C', wood: '#7D512D', stone: '#767E8A', darkIron: '#2A2F38', heraldry: '#A6333F', glow: '#FF7E26' },
        royal_bronze: { barrel: '#8C6A3E', brass: '#E2B857', wood: '#663F22', stone: '#83878E', darkIron: '#363A42', heraldry: '#285296', glow: '#FF9E2C' },
        obsidian_siege: { barrel: '#2A2E36', brass: '#C48A3B', wood: '#573620', stone: '#5B626E', darkIron: '#1E2128', heraldry: '#8F2936', glow: '#FF5E1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_citadel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.16 * S,
        plinthH: 0.24 * S,
        trackH: 0.06 * S,
        yawY: 0.29 * S,
        rDeck: 0.96 * S,
        deckH: 0.12 * S,
        cheekX: 0.42 * S,
        cheekThick: 0.14 * S,
        trunnionLocalY: 0.72 * S,
        trunnionZ: 0.12 * S,
        rTrunnion: 0.088 * S,
        barrelTotal: barrelLength * S,
        breechLen: barrelLength * 0.42 * S,
        muzzleLen: barrelLength * 0.58 * S,
        rBreech: 0.34 * S,
        rChamber: 0.305 * S,
        rChase: 0.245 * S,
        rNeck: 0.228 * S,
        rMuzzle: 0.315 * S,
        rBore: 0.168 * S,
        recoilStroke: 0.30 * S,
        rBall: 0.095 * S,
        elevationPitchRad: -0.105
    });

    const matBarrel = makeMat('mat_cannon_barrel', 'primary_surface', {
        color: pal.barrel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_cannon_dark_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_cannon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03
    });
    const matStone = makeMat('mat_cannon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matRope = makeMat('mat_cannon_rope', 'cloth_accent', {
        color: '#B89B72', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_cannon_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_citadel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_barrel) matByName.mat_cannon_barrel.color.set(p.barrel);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_cannon_dark_iron) matByName.mat_cannon_dark_iron.color.set(p.darkIron);
        if (matByName.mat_cannon_wood) matByName.mat_cannon_wood.color.set(p.wood);
        if (matByName.mat_cannon_stone) matByName.mat_cannon_stone.color.set(p.stone);
        if (matByName.mat_cannon_ember) {
            matByName.mat_cannon_ember.color.set(g);
            setDayEmissive(matByName.mat_cannon_ember, g, 0.30);
            setNightEmissive(matByName.mat_cannon_ember, g, 1.65);
        }
    });

    // ---- 1. Static Stone Bastion Plinth & Slew Track (strictly below yawY) ----
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.62],
        [L.rPlinth - 0.05 * S, L.plinthH * 0.72], [L.rPlinth - 0.05 * S, L.plinthH], [0, L.plinthH]
    ], 12, null, 38);
    const plinthMesh = markNamedPart(makeMesh('cannon_stone_plinth', bakeConvexEdgeHighlight(plinthGeo), matStone));
    animGroup.add(plinthMesh);

    const trackGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S], [L.rDeck + 0.07 * S, L.plinthH - 0.01 * S],
        [L.rDeck + 0.07 * S, L.plinthH + L.trackH], [L.rDeck - 0.04 * S, L.plinthH + L.trackH],
        [L.rDeck - 0.04 * S, L.plinthH + 0.02 * S], [0, L.plinthH + 0.02 * S]
    ], 24, null, 36);
    const trackMesh = markNamedPart(makeMesh('cannon_slew_track', bakeConvexEdgeHighlight(trackGeo), matDarkIron));
    animGroup.add(trackMesh);

    const lugGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const lug = makeMesh(`cannon_plinth_lug_${i + 1}`, lugGeo, matDarkIron);
        lug.position.set(Math.sin(ang) * (L.rPlinth - 0.05 * S), L.plinthH * 0.44, Math.cos(ang) * (L.rPlinth - 0.05 * S));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // ---- 2. Rotating Turntable & Oak Siege Carriage (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.85], [L.rDeck - 0.025 * S, L.deckH], [0, L.deckH]
    ], 24, null, 35);
    const deckMesh = markNamedPart(makeMesh('cannon_turntable_deck', deckGeo, matWood));
    turretYawPivot.add(deckMesh);

    const deckBandGeo = new THREE.TorusGeometry(L.rDeck + 0.005 * S, 0.026 * S, 8, 28);
    deckBandGeo.rotateX(Math.PI * 0.5);
    const deckBand = makeMesh('cannon_deck_iron_band', deckBandGeo, matDarkIron);
    deckBand.position.set(0, L.deckH * 0.5, 0);
    turretYawPivot.add(deckBand);
    deckBandGeo.dispose();

    // Stepped medieval oak carriage cheeks (axis: 'x' maps 2D u -> +Z, v -> +Y)
    const cheekPts = [
        [-0.78 * S, 0.08 * S],
        [0.64 * S, 0.08 * S],
        [0.66 * S, 0.48 * S],
        [0.44 * S, 0.72 * S],
        [-0.14 * S, 0.72 * S],
        [-0.22 * S, 0.54 * S],
        [-0.46 * S, 0.54 * S],
        [-0.54 * S, 0.36 * S],
        [-0.78 * S, 0.34 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.022 * S, {
        axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
    }));
    const capSquareGeo = makeRoundedBox(L.cheekThick + 0.04 * S, 0.13 * S, 0.28 * S, 0.024 * S, 2, 2.4);
    const strapGeo = makeRoundedBox(L.cheekThick + 0.032 * S, 0.065 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    const cheekBoltGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`cannon_carriage_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        turretYawPivot.add(cheek);

        const capSq = markNamedPart(makeMesh(`cannon_trunnion_cap_${tag}`, capSquareGeo, matDarkIron));
        capSq.position.set(sgn * L.cheekX, L.trunnionLocalY + 0.055 * S, L.trunnionZ);
        turretYawPivot.add(capSq);

        for (const [si, sz, sy] of [[1, 0.50 * S, 0.28 * S], [2, -0.34 * S, 0.28 * S], [3, -0.66 * S, 0.21 * S]]) {
            const strap = makeMesh(`cannon_cheek_strap_${tag}_${si}`, strapGeo, matDarkIron);
            strap.position.set(sgn * L.cheekX, sy, sz);
            turretYawPivot.add(strap);
            const bolt = makeMesh(`cannon_cheek_bolt_${tag}_${si}`, cheekBoltGeo, matBrass);
            bolt.position.set(sgn * (L.cheekX + L.cheekThick * 0.5 + 0.018 * S), sy, sz);
            turretYawPivot.add(bolt);
        }
    }
    cheekGeo.dispose();
    capSquareGeo.dispose();
    strapGeo.dispose();
    cheekBoltGeo.dispose();

    const transomSpan = (L.cheekX - L.cheekThick * 0.42) * 2;
    const frontTransom = markNamedPart(makeMesh('cannon_transom_front', makeRoundedBox(transomSpan, 0.24 * S, 0.22 * S, 0.025 * S, 2, 2.45), matWood));
    frontTransom.position.set(0, L.deckH + 0.14 * S, 0.46 * S);
    const rearTransom = markNamedPart(makeMesh('cannon_transom_rear', makeRoundedBox(transomSpan, 0.22 * S, 0.26 * S, 0.025 * S, 2, 2.45), matWood));
    rearTransom.position.set(0, L.deckH + 0.13 * S, -0.56 * S);
    turretYawPivot.add(frontTransom, rearTransom);

    // Elevation stool bed & wooden quoin wedge beneath the breech
    const stoolBed = makeMesh('cannon_stool_bed', makeRoundedBox(transomSpan * 0.82, 0.09 * S, 0.72 * S, 0.02 * S, 1, 2.5), matWood);
    stoolBed.position.set(0, L.deckH + 0.27 * S, -0.30 * S);
    const quoinPts = [[-0.22 * S, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [-0.22 * S, 0.19 * S]];
    const quoinGeo = makeBeveledExtrude(quoinPts, 0.28 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 1 });
    const quoinMesh = markNamedPart(makeMesh('cannon_elevation_quoin', quoinGeo, matWood));
    quoinMesh.position.set(0, L.deckH + 0.305 * S, -0.34 * S);
    const quoinHandle = makeMesh('cannon_quoin_handle', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.038 * S, 0.09 * S], [0, 0.105 * S]], 10), matBrass);
    quoinHandle.rotation.x = -Math.PI * 0.5;
    quoinHandle.position.set(0, L.deckH + 0.39 * S, -0.56 * S);
    turretYawPivot.add(stoolBed, quoinMesh, quoinHandle);
    quoinGeo.dispose();

    // Asymmetric deck accessories inside rotating turntable (zero 360° yaw sweep collision)
    if (hasShieldAndAmmo) {
        // Left side (+X): Oak shot rack + 3-ball iron cannonball pyramid
        const rackBase = markNamedPart(makeMesh('cannon_ammo_rack', makeRoundedBox(0.28 * S, 0.07 * S, 0.46 * S, 0.018 * S, 2, 2.4), matWood));
        rackBase.position.set(0.70 * S, L.deckH + 0.03 * S, -0.14 * S);
        turretYawPivot.add(rackBase);

        const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
        const ballY0 = L.deckH + 0.055 * S + L.rBall;
        for (const [bi, bx, by, bz] of [
            [1, 0.70 * S, ballY0, -0.24 * S],
            [2, 0.70 * S, ballY0, -0.04 * S],
            [3, 0.70 * S, ballY0 + L.rBall * 1.62, -0.14 * S]
        ]) {
            const ball = makeMesh(`cannon_iron_shot_${bi}`, ballGeo, matDarkIron);
            ball.position.set(bx, by, bz);
            turretYawPivot.add(ball);
        }
        ballGeo.dispose();

        // Right side (-X): Brass slow-match brazier / linstock holder with glowing ember coal
        const brazierStem = makeMesh('cannon_brazier_stem', makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.08 * S, 0.06 * S], [0.045 * S, 0.08 * S],
            [0.045 * S, 0.36 * S], [0.11 * S, 0.44 * S], [0.12 * S, 0.50 * S],
            [0.085 * S, 0.50 * S], [0.07 * S, 0.42 * S], [0, 0.42 * S]
        ], 12), matBrass);
        brazierStem.position.set(-0.70 * S, L.deckH - 0.01 * S, -0.18 * S);
        const brazierCoal = markNamedPart(makeMesh('cannon_brazier_ember', new THREE.SphereGeometry(0.068 * S, 10, 8), matEmber, false));
        brazierCoal.position.set(-0.70 * S, L.deckH + 0.46 * S, -0.18 * S);
        turretYawPivot.add(brazierStem, brazierCoal);
    }

    // ---- 3. Barrel Pitch Pivot & Trunnion Cradle (barrel_pitch_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [L.elevationPitchRad, 0, 0] });

    // Trunnion pins bridging into the carriage cheek caps (zero floating gap)
    const trunnionPinGeo = makeLatheProfile([
        [0, -(L.cheekX + 0.06 * S)], [L.rTrunnion, -(L.cheekX + 0.06 * S)],
        [L.rTrunnion, L.cheekX + 0.06 * S], [0, L.cheekX + 0.06 * S]
    ], 14);
    trunnionPinGeo.rotateZ(Math.PI * 0.5);
    const trunnionShaft = markNamedPart(makeMesh('cannon_trunnion_shaft', trunnionPinGeo, matDarkIron));
    barrelPitchOffset.add(trunnionShaft);
    trunnionPinGeo.dispose();

    // Forged iron recoil cradle rails riding on trunnion axis
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.11 * S, 0.72 * S, 0.014 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`cannon_recoil_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matDarkIron);
        rail.position.set(sgn * (L.rChamber + 0.015 * S), -0.04 * S, -0.02 * S);
        barrelPitchOffset.add(rail);
    }
    railGeo.dispose();

    // Optional armored gunner's mantlet shield flanking the trunnion cradle
    if (hasShieldAndAmmo) {
        const shieldFrame = markNamedPart(makeMesh('cannon_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.62 * S, 0.065 * S, 0.02 * S, 2, 2.5)), matDarkIron));
        shieldFrame.position.set(0, 0.14 * S, 0.24 * S);
        const shieldRimL = makeMesh('cannon_mantlet_wing_l', makeRoundedBox(0.18 * S, 0.56 * S, 0.055 * S, 0.016 * S, 1, 2.5), matBrass);
        shieldRimL.position.set(0.60 * S, 0.14 * S, 0.18 * S);
        shieldRimL.rotation.y = -0.35;
        const shieldRimR = makeMesh('cannon_mantlet_wing_r', makeRoundedBox(0.18 * S, 0.56 * S, 0.055 * S, 0.016 * S, 1, 2.5), matBrass);
        shieldRimR.position.set(-0.60 * S, 0.14 * S, 0.18 * S);
        shieldRimR.rotation.y = 0.35;
        barrelPitchOffset.add(shieldFrame, shieldRimL, shieldRimR);
    }

    // ---- 4. Recoil Slide Pivot & Hero Sculpted Siege Cannon Barrel (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Hero siege cannon barrel profile (+Y rotated +90 deg X -> +Z forward toward muzzle, deep recessed bore)
    const zB = -L.breechLen;
    const zM = L.muzzleLen;
    const barrelPairs = [
        [0, zB],
        [L.rBreech * 0.78, zB],
        [L.rBreech, zB + 0.05 * S],
        [L.rBreech * 1.03, zB + 0.11 * S],
        [L.rBreech * 0.94, zB + 0.16 * S],
        [L.rChamber, zB + 0.22 * S],
        [L.rChamber * 0.95, 0.02 * S],
        [L.rChase, zM - 0.34 * S],
        [L.rNeck, zM - 0.24 * S],
        [L.rNeck * 1.06, zM - 0.20 * S],
        [L.rNeck * 0.98, zM - 0.15 * S],
        [L.rMuzzle, zM - 0.06 * S],
        [L.rMuzzle * 0.96, zM],
        [L.rBore + 0.035 * S, zM],
        [L.rBore, zM - 0.03 * S],
        [L.rBore * 0.94, zM - 0.56 * S],
        [0, zM - 0.56 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelPairs, 24, null, 34);
    barrelGeo.rotateX(Math.PI * 0.5);
    const heroBarrel = markNamedPart(makeMesh('cannon_hero_barrel', bakeConvexEdgeHighlight(barrelGeo), matBarrel));
    recoilPivot.add(heroBarrel);
    barrelGeo.dispose();

    // Deep recessed muzzle bore ember glow disc (subtle by day, vivid heated bore at night)
    const boreEmberGeo = makeLatheProfile([[0, 0], [L.rBore * 0.88, 0], [L.rBore * 0.88, 0.025 * S], [0, 0.025 * S]], 16);
    boreEmberGeo.rotateX(Math.PI * 0.5);
    const boreEmber = makeMesh('cannon_bore_ember_core', boreEmberGeo, matEmber, false);
    boreEmber.position.set(0, 0, zM - 0.54 * S);
    recoilPivot.add(boreEmber);
    boreEmberGeo.dispose();

    // Cascabel breech knob & forged breeching loop (back_34 focal anchor)
    const cascabelGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.12 * S, 0.06 * S], [0.085 * S, 0.11 * S],
        [0.135 * S, 0.18 * S], [0.14 * S, 0.24 * S], [0.095 * S, 0.29 * S], [0, 0.31 * S]
    ], 16, null, 38);
    cascabelGeo.rotateX(-Math.PI * 0.5);
    const cascabelMesh = markNamedPart(makeMesh('cannon_cascabel_pommel', cascabelGeo, matBrass));
    cascabelMesh.position.set(0, 0, zB + 0.02 * S);
    recoilPivot.add(cascabelMesh);
    cascabelGeo.dispose();

    const breechLoopGeo = new THREE.TorusGeometry(0.115 * S, 0.026 * S, 8, 16);
    const breechLoop = makeMesh('cannon_breeching_ring', breechLoopGeo, matDarkIron);
    breechLoop.position.set(0, -0.04 * S, zB - 0.27 * S);
    recoilPivot.add(breechLoop);
    breechLoopGeo.dispose();

    // Parametric reinforcement astragal bands + chunky 1.5x domed rivets along the barrel chase
    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const zBandStart = zB + 0.34 * S;
    const zBandEnd = zM - 0.38 * S;
    for (let bi = 0; bi < ringCount; bi++) {
        const u = ringCount === 1 ? 0.5 : bi / (ringCount - 1);
        const bz = zBandStart + u * (zBandEnd - zBandStart);
        const rLocal = L.rChamber * (1 - u) + L.rChase * u;
        const bandGeo = makeLatheProfile([
            [rLocal - 0.015 * S, -0.055 * S], [rLocal + 0.028 * S, -0.042 * S],
            [rLocal + 0.036 * S, 0], [rLocal + 0.028 * S, 0.042 * S], [rLocal - 0.015 * S, 0.055 * S]
        ], 22, null, 36);
        bandGeo.rotateX(Math.PI * 0.5);
        const bandMesh = markNamedPart(makeMesh(`cannon_reinforce_band_${bi + 1}`, bandGeo, matBrass));
        bandMesh.position.set(0, 0, bz);
        recoilPivot.add(bandMesh);
        bandGeo.dispose();

        for (let ri = 0; ri < 6; ri++) {
            const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
            const rv = makeMesh(`cannon_band_rivet_${bi + 1}_${ri + 1}`, rivetGeo, matDarkIron);
            rv.position.set(Math.cos(ang) * (rLocal + 0.034 * S), Math.sin(ang) * (rLocal + 0.034 * S), bz);
            recoilPivot.add(rv);
        }
    }
    rivetGeo.dispose();

    // Muzzle crown brass fillet ring + front iron sight bead
    const muzzleRingGeo = new THREE.TorusGeometry(L.rMuzzle - 0.012 * S, 0.028 * S, 10, 24);
    const muzzleRing = markNamedPart(makeMesh('cannon_muzzle_collar', muzzleRingGeo, matBrass));
    muzzleRing.position.set(0, 0, zM - 0.07 * S);
    const frontSight = makeMesh('cannon_front_sight', makeRoundedBox(0.036 * S, 0.075 * S, 0.055 * S, 0.008 * S, 1, 2.5), matBrass);
    frontSight.position.set(0, L.rMuzzle + 0.02 * S, zM - 0.07 * S);
    recoilPivot.add(muzzleRing, frontSight);
    muzzleRingGeo.dispose();

    // Twin arched bronze dolphin lifting handles (top_down & front_34 signature detail)
    for (const sgn of [-1, 1]) {
        const dolphinPts = [
            [sgn * 0.095 * S, L.rChamber * 0.86, -0.18 * S],
            [sgn * 0.115 * S, L.rChamber + 0.10 * S, -0.08 * S],
            [sgn * 0.115 * S, L.rChamber + 0.11 * S, 0.10 * S],
            [sgn * 0.092 * S, L.rChamber * 0.84, 0.22 * S]
        ];
        const dolphinGeo = makeTaperedTube(dolphinPts, [0.032 * S, 0.038 * S, 0.038 * S, 0.032 * S], 14, 10);
        const dolphin = markNamedPart(makeMesh(`cannon_dolphin_handle_${sgn > 0 ? 'l' : 'r'}`, dolphinGeo, matBrass));
        recoilPivot.add(dolphin);
        dolphinGeo.dispose();
    }

    // Touch-hole priming pan + curving slow-match fuse + glowing ember tip
    const ventZ = zB + 0.24 * S;
    const ventPan = markNamedPart(makeMesh('cannon_vent_pan', makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.012 * S, 1, 2.5), matBrass));
    ventPan.position.set(0, L.rChamber + 0.015 * S, ventZ);
    recoilPivot.add(ventPan);

    const fusePts = [
        [0, L.rChamber + 0.025 * S, ventZ],
        [0.03 * S, L.rChamber + 0.11 * S, ventZ - 0.04 * S],
        [0.09 * S, L.rChamber + 0.15 * S, ventZ - 0.10 * S],
        [0.14 * S, L.rChamber + 0.12 * S, ventZ - 0.15 * S]
    ];
    const fuseGeo = makeTaperedTube(fusePts, [0.016 * S, 0.015 * S, 0.014 * S, 0.012 * S], 12, 8);
    const fuseMesh = makeMesh('cannon_ignition_fuse', fuseGeo, matRope);
    const emberTip = markNamedPart(makeMesh('cannon_fuse_ember', new THREE.SphereGeometry(0.032 * S, 10, 8), matEmber, false));
    emberTip.position.set(0.14 * S, L.rChamber + 0.12 * S, ventZ - 0.15 * S);
    recoilPivot.add(fuseMesh, emberTip);
    fuseGeo.dispose();

    // Dorsal heraldic crest medallion on the first reinforce + 512px medieval_heraldry decal
    const crestBoss = markNamedPart(makeMesh('cannon_crest_medallion', makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.032 * S], [0.118 * S, 0.042 * S], [0, 0.042 * S]
    ], 18), matBrass));
    crestBoss.position.set(0, L.rChamber - 0.022 * S, zB + 0.56 * S);
    recoilPivot.add(crestBoss);

    const heraldryMat = makeCanvasDecal('mat_cannon_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldry, primaryColor: '#F0C65A', accentColor: pal.darkIron
        });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('cannon_barrel_heraldry', crestBoss, heraldryMat, [0.21 * S, 0.21 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: recoilPivot
    });

    // Diagonal iron tie-rod struts anchoring the front transom to the cheek bolsters
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`cannon_cheek_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.cheekX - 0.04 * S), L.deckH + 0.04 * S, 0.54 * S],
            [sgn * (L.cheekX - 0.04 * S), L.deckH + 0.34 * S, 0.34 * S],
            0.024 * S, matDarkIron, { parent: turretYawPivot, embed: 0.02 * S });
    }

    // ---- 5. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, zM + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_vent', recoilPivot, [0, L.rChamber + 0.06 * S, ventZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, trackMesh, deckMesh], { name: 'col_cannon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(heroBarrel, { name: 'col_cannon_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}