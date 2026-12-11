// Asset: currency_dollar_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Three.js r187+

export const meta = {
    id: 'currency_dollar_icon',
    name: 'Currency Dollar 3D Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'currency_badge'],
    sceneTags: ['ui', 'icon', 'currency', 'dollar', 'fintech', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_emerald', options: ['mint_emerald', 'royal_bullion', 'saas_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.28, step: 0.02 },
        orbitCount: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Fintech Badge',
            values: { colorway: 'mint_emerald', accentColor: '', extrudeDepth: 0.20, orbitCount: 1, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Cobalt Icon',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.16, orbitCount: 0, hasPedestal: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Bullion Emblem',
            values: { colorway: 'royal_bullion', accentColor: '', extrudeDepth: 0.26, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Telemetry Pulse',
            values: { colorway: 'mint_emerald', accentColor: '#00E5FF', extrudeDepth: 0.20, orbitCount: 2, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Gold Emblem',
            values: { colorway: 'royal_bullion', accentColor: '#FF9E2C', extrudeDepth: 0.22, orbitCount: 1, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crypto_coin_stack_icon', 'wallet_card_icon', 'stock_chart_up_icon', 'vault_shield_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_emerald', 'royal_bullion', 'saas_cobalt'], 'mint_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.28, 0.20);
    const orbitCount = clampInt(options.orbitCount, 0, 2, 1);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        mint_emerald: {
            frame: '#E6F5EE',
            metal: '#2F8F5B',
            gold: '#E5B44C',
            plinth: '#232B2E',
            glass: '#7CE8C2',
            glow: '#34E89E'
        },
        royal_bullion: {
            frame: '#F4EBE0',
            metal: '#C89238',
            gold: '#F2C96B',
            plinth: '#28221E',
            glass: '#FFE2A8',
            glow: '#FF9E2C'
        },
        saas_cobalt: {
            frame: '#E2E9F2',
            metal: '#2F6FD6',
            gold: '#D8B154',
            plinth: '#222834',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const badgeHVal = 0.74 * S;
    const plinthHVal = 0.15 * S;
    const stemHVal = 0.18 * S;
    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: plinthHVal,
        plinthD: 0.56 * S,
        stemH: stemHVal,
        badgeW: 0.74 * S,
        badgeH: badgeHVal,
        badgeD: extrudeDepth * S,
        badgeY: hasPedestal ? (plinthHVal + stemHVal + badgeHVal * 0.5) : 0,
        rS: 0.036 * S,
        rRim: 0.285 * S,
        rOrbit1: 0.50 * S,
        rOrbit2: 0.57 * S,
        rCoin: 0.044 * S
    });

    const matFrame = makeMat('mat_currency_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_currency_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_currency_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matPlinth = makeMat('mat_currency_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_currency_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_currency_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_currency_frame) matByName.mat_currency_frame.color.set(p.frame);
        if (matByName.mat_currency_metal) matByName.mat_currency_metal.color.set(p.metal);
        if (matByName.mat_currency_gold) matByName.mat_currency_gold.color.set(p.gold);
        if (matByName.mat_currency_plinth) matByName.mat_currency_plinth.color.set(p.plinth);
        if (matByName.mat_currency_glass) matByName.mat_currency_glass.color.set(p.glass);
        if (matByName.mat_currency_glow) {
            matByName.mat_currency_glow.color.set(g);
            setDayEmissive(matByName.mat_currency_glow, g, 0.32);
            setNightEmissive(matByName.mat_currency_glow, g, 1.55);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'currency_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'currency_plinth_trim',
            makeRoundedBox(L.plinthW - 0.06 * S, 0.026 * S, L.plinthD - 0.06 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(
                    `currency_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    footGeo,
                    matMetal
                );
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'currency_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_currency_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10161D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('USD · LIVE', 34, h * 0.44, 290);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(34, h * 0.72, 190, 14);
            const bars = [26, 44, 34, 62, 78];
            for (let i = 0; i < bars.length; i++) {
                ctx2d.fillRect(346 + i * 26, h - 26 - bars[i], 16, bars[i]);
            }
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        mountSurfaceDecal('currency_plaque_face', plaqueHousing, matPlaque, [0.285 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPort = makeMesh(
            'currency_plinth_rear_port',
            makeRoundedBox(0.22 * S, 0.056 * S, 0.032 * S, 0.009 * S, 2, 2.5),
            matMetal
        );
        mountOnBounds(rearPort, plinth, '-z', 0.010 * S, [0, 0, 0], animGroup);

        const stem = markNamedPart(makeMesh(
            'currency_stem',
            makeRoundedBox(0.15 * S, L.stemH + 0.04 * S, 0.15 * S, 0.028 * S, 2, 2.5),
            matMetal
        ));
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.23 * S, 0.036 * S, 0.23 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('currency_stem_collar_bot', collarGeo, matFrame);
        collarBot.position.set(0, L.plinthH + 0.024 * S, 0);
        const collarTop = makeMesh('currency_stem_collar_top', collarGeo, matFrame);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.010 * S, 0);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();

        addAutoCollider(plinth, { name: 'col_currency_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    const badgeOuter = markNamedPart(makeMesh(
        'currency_badge_shell',
        makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.14 * S, 3, 2.6),
        matFrame
    ));
    badgeOuter.position.set(0, L.badgeY, 0);
    animGroup.add(badgeOuter);

    const frontRecess = makeMesh(
        'currency_front_recess',
        makeRecessedPanel(L.badgeW * 0.80, L.badgeH * 0.80, 0.056 * S, 0.042 * S, 0.036 * S, 0.008 * S),
        matPlinth
    );
    frontRecess.position.set(0, L.badgeY, L.badgeD * 0.5 - 0.014 * S);
    animGroup.add(frontRecess);

    const rearRecess = makeMesh(
        'currency_rear_recess',
        makeRecessedPanel(L.badgeW * 0.68, L.badgeH * 0.54, 0.048 * S, 0.036 * S, 0.028 * S, 0.007 * S),
        matPlinth
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.badgeY, -L.badgeD * 0.5 + 0.012 * S);
    animGroup.add(rearRecess);

    const louverGeo = makeRoundedBox(L.badgeW * 0.48, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`currency_rear_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.badgeY - 0.105 * S + i * 0.044 * S, -L.badgeD * 0.5 - 0.002 * S);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rearPlate = markNamedPart(makeMesh(
        'currency_rear_plate',
        makeRoundedBox(0.32 * S, 0.092 * S, 0.024 * S, 0.008 * S, 2, 2.5),
        matMetal
    ));
    rearPlate.position.set(0, L.badgeY + 0.125 * S, -L.badgeD * 0.5 - 0.006 * S);
    animGroup.add(rearPlate);

    const matRearDecal = makeCanvasDecal('mat_currency_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RESERVE · 999.9', w * 0.5, h * 0.5, w - 36);
    }, { width: 512, height: 144, roughness: 0.35, metalness: 0.15 });
    mountSurfaceDecal('currency_rear_decal', rearPlate, matRearDecal, [0.275 * S, 0.068 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rimGeo = new THREE.TorusGeometry(L.rRim, 0.020 * S, 10, 28);
    const frontRim = makeMesh('currency_front_rim_ring', rimGeo, matMetal);
    frontRim.position.set(0, L.badgeY, L.badgeD * 0.5 + 0.006 * S);
    const rearRim = makeMesh('currency_rear_rim_ring', rimGeo, matMetal);
    rearRim.scale.set(0.84, 0.84, 0.84);
    rearRim.position.set(0, L.badgeY, -L.badgeD * 0.5 - 0.004 * S);
    animGroup.add(frontRim, rearRim);
    rimGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rRim - 0.032 * S, 0.011 * S, 8, 28);
    const glowRing = makeMesh('currency_glow_ring', glowRingGeo, matGlow, false);
    glowRing.position.set(0, L.badgeY, L.badgeD * 0.5 + 0.002 * S);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const acrylicGeo = new THREE.CylinderGeometry(L.rRim - 0.036 * S, L.rRim - 0.036 * S, 0.014 * S, 28);
    acrylicGeo.rotateX(Math.PI * 0.5);
    const innerAcrylic = makeMesh('currency_inner_acrylic', acrylicGeo, matGlass, false);
    innerAcrylic.position.set(0, L.badgeY, L.badgeD * 0.5 - 0.006 * S);
    animGroup.add(innerAcrylic);
    acrylicGeo.dispose();

    const sideFinGeo = makeRoundedBox(0.042 * S, L.badgeH * 0.44, 0.062 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`currency_side_fin_${sx > 0 ? 'l' : 'r'}`, sideFinGeo, matMetal);
        fin.position.set(sx * (L.badgeW * 0.5 + 0.012 * S), L.badgeY, 0);
        animGroup.add(fin);
    }
    sideFinGeo.dispose();

    const crownCap = makeMesh(
        'currency_top_crown_cap',
        makeRoundedBox(0.24 * S, 0.036 * S, 0.088 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    crownCap.position.set(0, L.badgeY + L.badgeH * 0.5 + 0.010 * S, 0);
    animGroup.add(crownCap);

    const rivetGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivet = makeMesh(
                `currency_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                rivetGeo,
                matGold
            );
            rivet.position.set(sx * (L.badgeW * 0.39), L.badgeY + sy * (L.badgeH * 0.39), L.badgeD * 0.5 + 0.004 * S);
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.badgeY, L.badgeD * 0.5 + 0.036 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-12, 12] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85, swayAmpDeg: 7, swayHz: 0.6 }
    }));

    const sPts = [
        [0.105 * S, 0.148 * S, 0],
        [0.072 * S, 0.184 * S, 0],
        [0.000 * S, 0.194 * S, 0],
        [-0.078 * S, 0.176 * S, 0],
        [-0.112 * S, 0.118 * S, 0],
        [-0.095 * S, 0.056 * S, 0],
        [-0.042 * S, 0.020 * S, 0],
        [0.000 * S, 0.000 * S, 0],
        [0.045 * S, -0.020 * S, 0],
        [0.102 * S, -0.058 * S, 0],
        [0.116 * S, -0.118 * S, 0],
        [0.078 * S, -0.178 * S, 0],
        [0.000 * S, -0.194 * S, 0],
        [-0.074 * S, -0.182 * S, 0],
        [-0.108 * S, -0.142 * S, 0]
    ];
    const sGeo = makeTaperedTube(sPts, L.rS, {
        tubularSeg: 34,
        radialSeg: 12,
        profile: 'rect',
        squareness: 0.72,
        aspect: 1.15,
        normalHint: [0, 0, 1],
        capEnds: true
    });
    const dollarS = markNamedPart(makeMesh('currency_dollar_s', sGeo, matGold));
    corePivot.add(dollarS);

    const sCapGeo = makeRoundedBox(0.054 * S, 0.054 * S, 0.076 * S, 0.014 * S, 2, 2.5);
    const sCapTop = makeMesh('currency_s_cap_top', sCapGeo, matGold);
    sCapTop.position.set(0.105 * S, 0.148 * S, 0);
    const sCapBot = makeMesh('currency_s_cap_bot', sCapGeo, matGold);
    sCapBot.position.set(-0.108 * S, -0.142 * S, 0);
    corePivot.add(sCapTop, sCapBot);
    sCapGeo.dispose();

    const barGeo = makeRoundedBox(0.032 * S, 0.495 * S, 0.052 * S, 0.009 * S, 2, 2.5);
    const barCapGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.062 * S, 0.007 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bar = makeMesh(`currency_dollar_bar_${tag}`, barGeo, matGold);
        bar.position.set(sx * 0.030 * S, 0, -0.004 * S);
        corePivot.add(bar);
        for (const sy of [-1, 1]) {
            const cap = makeMesh(`currency_bar_cap_${tag}_${sy > 0 ? 't' : 'b'}`, barCapGeo, matMetal);
            cap.position.set(sx * 0.030 * S, sy * 0.248 * S, -0.004 * S);
            corePivot.add(cap);
        }
    }
    barGeo.dispose();
    barCapGeo.dispose();

    if (orbitCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.badgeY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.40, 0, 0.24] });
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.017 * S, 8, 30);
        ring1Offset.add(makeMesh('currency_orbit_ring_1', ring1Geo, matMetal));
        ring1Geo.dispose();

        const coinGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, 0.022 * S, 14);
        coinGeo.rotateX(Math.PI * 0.5);
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const orbCoin = makeMesh(`currency_orb_coin_${idx + 1}`, coinGeo, matGold);
            orbCoin.position.set(Math.cos(ang) * L.rOrbit1, Math.sin(ang) * L.rOrbit1, 0);
            ring1Offset.add(orbCoin);
        }
        coinGeo.dispose();
    }

    if (orbitCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.badgeY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.34, 0, -0.28] });
        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.013 * S, 8, 32);
        ring2Offset.add(makeMesh('currency_orbit_ring_2', ring2Geo, matGold));
        ring2Geo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
        for (const [idx, ang] of [1.15, Math.PI + 1.15].entries()) {
            const orbGem = makeMesh(`currency_orb_gem_${idx + 1}`, gemGeo, matGlow, false);
            orbGem.position.set(Math.cos(ang) * L.rOrbit2, Math.sin(ang) * L.rOrbit2, 0);
            ring2Offset.add(orbGem);
        }
        gemGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.badgeY + L.badgeH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(badgeOuter, { name: 'col_currency_badge', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}