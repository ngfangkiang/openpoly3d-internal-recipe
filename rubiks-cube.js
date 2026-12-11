// Asset: rubiks_cube | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: 3x3 articulated speedcube on optional weighted display plinth with 6-axis core spider,
// 26 chamfered cubies, 54 glossy acrylic tiles, rotatable Y-slice pivots, and localized night LED core.

export const meta = {
    id: 'rubiks_cube',
    name: "Rubik's 3x3 Speedcube",
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'interactive_puzzle', 'rotatable_layers'],
    sceneTags: ['puzzle', 'cube', 'toy', 'speedcube', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_six', options: ['classic_six', 'pastel_macaron', 'carbon_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        topTwistDeg: { type: 'number', group: 'state', default: 20, min: -45, max: 45, step: 5 },
        tileInset: { type: 'number', group: 'proportion', default: 0.80, min: 0.72, max: 0.88, step: 0.04 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Speedcube Showcase',
            values: { colorway: 'classic_six', accentColor: '', topTwistDeg: 20, tileInset: 0.80, hasDisplayStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Solved Pastel Desk Cube',
            values: { colorway: 'pastel_macaron', accentColor: '', topTwistDeg: 0, tileInset: 0.72, hasDisplayStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Competition Display',
            values: { colorway: 'classic_six', accentColor: '#FF9E2C', topTwistDeg: 35, tileInset: 0.88, hasDisplayStand: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Carbon Neon Night Edition',
            values: { colorway: 'carbon_neon', accentColor: '#00E5FF', topTwistDeg: 25, tileInset: 0.84, hasDisplayStand: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Freestanding Counter-Twist',
            values: { colorway: 'carbon_neon', accentColor: '#FF3B6B', topTwistDeg: -30, tileInset: 0.84, hasDisplayStand: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mechanical_fidget_cube', 'acrylic_chess_king_showcase', 'retro_handheld_console_showcase', 'magnetic_desk_sculpture'],
    trademarkNotice: "Rubik's Cube is a registered trademark of Spin Master Toys UK Limited; this procedural 3D asset is an independent stylized puzzle cube representation."
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_six', 'pastel_macaron', 'carbon_neon'], 'classic_six');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const topTwistDeg = clamp(options.topTwistDeg, -45, 45, 20);
    const tileInset = clamp(options.tileInset, 0.72, 0.88, 0.80);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, topTwistDeg, tileInset, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        classic_six: {
            body: '#1F242C', metal: '#B8C4D0', plinth: '#262B34', core: '#3A414A', glow: '#00E5FF',
            white: '#F5F7FA', yellow: '#FFD21E', green: '#1FA34A', blue: '#1E60D5', red: '#D92B3A', orange: '#FF6F1E'
        },
        pastel_macaron: {
            body: '#E8E0D5', metal: '#D4A24C', plinth: '#3B3430', core: '#7A7068', glow: '#FF9E2C',
            white: '#FFF8EE', yellow: '#FFE57F', green: '#6BD49A', blue: '#6CA8FF', red: '#FF7B89', orange: '#FFA66B'
        },
        carbon_neon: {
            body: '#171B22', metal: '#6E7A8A', plinth: '#1E222B', core: '#2E3542', glow: '#00E5FF',
            white: '#E6F2FF', yellow: '#FFE600', green: '#00E074', blue: '#009EFF', red: '#FF2A5F', orange: '#FF7A00'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_six;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const cubieSize = 0.256 * S;
    const cubieGap = 0.008 * S;
    const step = cubieSize + cubieGap;
    const cubeSpan = step * 2 + cubieSize;
    const standH = hasDisplayStand ? 0.16 * S : 0;
    const cradleLift = hasDisplayStand ? 0.065 * S : 0;
    const cubeBottomY = standH + cradleLift;
    const cubeCenterY = cubeBottomY + cubeSpan * 0.5;

    const L = strictLayout({
        S,
        cubieSize,
        cubieGap,
        step,
        cubeSpan,
        rCubie: 0.028 * S,
        tileW: cubieSize * tileInset,
        tileThick: 0.014 * S,
        rTile: 0.005 * S,
        tileProtrude: 0.004 * S,
        rTrack: step * 0.96,
        trackH: cubieSize * 0.44,
        rCore: cubieSize * 0.36,
        rAxle: 0.032 * S,
        rRing: step * 0.62,
        standW: cubeSpan * 1.18,
        standH,
        standD: cubeSpan * 1.14,
        cradleW: cubeSpan * 0.82,
        cradleH: 0.088 * S,
        cubeBottomY,
        cubeCenterY,
        cubeTopY: cubeBottomY + cubeSpan
    });

    const bodyMicro = colorway === 'carbon_neon' ? 'carbon_weave' : 'panel_lines';
    const matBody = makeMat('mat_cubie_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, microKind: bodyMicro, normalScale: 0.35
    });
    const matCoreMech = makeMat('mat_core_mech', 'metal_hardware', {
        color: pal.core, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matStandMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matStandPlinth = makeMat('mat_stand_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCoreGlow = makeMat('mat_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const tileMats = {
        white: makeMat('mat_tile_white', 'cloth_accent', { color: pal.white, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy' }),
        yellow: makeMat('mat_tile_yellow', 'cloth_accent', { color: pal.yellow, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy' }),
        green: makeMat('mat_tile_green', 'cloth_accent', { color: pal.green, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy' }),
        blue: makeMat('mat_tile_blue', 'cloth_accent', { color: pal.blue, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy' }),
        red: makeMat('mat_tile_red', 'cloth_accent', { color: pal.red, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy' }),
        orange: makeMat('mat_tile_orange', 'cloth_accent', { color: pal.orange, roughness: 0.14, metalness: 0.04, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08, surfaceFinish: 'glossy' })
    };

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_six;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cubie_body) matByName.mat_cubie_body.color.set(p.body);
        if (matByName.mat_core_mech) matByName.mat_core_mech.color.set(p.core);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_stand_plinth) matByName.mat_stand_plinth.color.set(p.plinth);
        for (const k of ['white', 'yellow', 'green', 'blue', 'red', 'orange']) {
            const m = matByName[`mat_tile_${k}`];
            if (m) m.color.set(p[k]);
        }
        if (matByName.mat_core_glow) {
            matByName.mat_core_glow.color.set(g);
            setDayEmissive(matByName.mat_core_glow, g, 0.28);
            setNightEmissive(matByName.mat_core_glow, g, 1.45);
        }
    });

    // Optional weighted exhibition stand
    let standBase = null;
    if (hasDisplayStand) {
        standBase = markNamedPart(makeMesh(
            'cube_stand_base',
            makeRoundedBox(L.standW, L.standH, L.standD, 0.036 * S, lodSeg(3, 2), roleProfile.smoothness),
            matStandPlinth
        ));
        standBase.position.set(0, L.standH * 0.5, 0);
        animGroup.add(standBase);

        const footGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.12 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cube_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matStandMetal);
                foot.position.set(sx * (L.standW * 0.39), 0.013 * S, sz * (L.standD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const collarTrim = makeMesh(
            'cube_stand_collar_ring',
            makeRoundedBox(L.cradleW * 1.06, 0.024 * S, L.cradleW * 1.06, 0.010 * S, 2, 2.6),
            matStandMetal
        );
        collarTrim.position.set(0, L.standH + 0.004 * S, 0);
        animGroup.add(collarTrim);

        const cradlePedestal = markNamedPart(makeMesh(
            'cube_stand_cradle',
            makeRecessedPanel(L.cradleW, L.cradleH, L.cradleW, 0.048 * S, 0.024 * S, 0.010 * S, { upAxis: '+y' }),
            matStandPlinth
        ));
        cradlePedestal.position.set(0, L.standH + L.cradleH * 0.5 - 0.008 * S, 0);
        animGroup.add(cradlePedestal);

        const standLedStrip = makeMesh(
            'cube_stand_accent_strip',
            makeRoundedBox(L.cradleW * 0.88, 0.010 * S, L.cradleW * 0.88, 0.004 * S, 1, 2.4),
            matCoreGlow,
            false
        );
        standLedStrip.position.set(0, L.standH + 0.018 * S, 0);
        animGroup.add(standLedStrip);

        const rearVent = makeMesh(
            'cube_stand_rear_vent',
            makeRecessedPanel(L.standW * 0.44, L.standH * 0.52, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S),
            matCoreMech
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.standH * 0.5, -L.standD * 0.5 + 0.008 * S);
        animGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh(
            'cube_stand_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.038 * S, 0.012 * S, 2, 2.6),
            matStandMetal
        ));
        mountOnBounds(plaqueHousing, standBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cube_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5F7FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SPEEDCUBE 3x3', 36, h * 0.40, w - 130);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('MAG-CORE SERIES', 36, h * 0.72, w - 130);
            const gridX = w - 98;
            const gridY = 28;
            const sq = 22;
            const miniCols = [pal.red, pal.yellow, pal.blue, pal.green, pal.white, pal.orange, pal.blue, pal.orange, pal.red];
            for (let i = 0; i < 9; i++) {
                ctx2d.fillStyle = miniCols[i];
                ctx2d.fillRect(gridX + (i % 3) * (sq + 4), gridY + Math.floor(i / 3) * (sq + 4), sq, sq);
            }
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('cube_stand_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Central 6-axis speedcube core spider & magnetic ring
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cubeCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreSphere = makeMesh('cube_core_spider_hub', new THREE.SphereGeometry(L.rCore, 14, 10), matCoreMech);
    corePivot.add(coreSphere);

    const axleProfile = [
        [0, -L.step * 0.96], [L.rAxle, -L.step * 0.96], [L.rAxle, L.step * 0.96], [0, L.step * 0.96]
    ];
    const axleGeo = makeLatheProfile(axleProfile, 10);
    const axleY = makeMesh('cube_core_axle_y', axleGeo, matCoreMech);
    const axleX = makeMesh('cube_core_axle_x', axleGeo, matCoreMech);
    axleX.rotation.z = -Math.PI * 0.5;
    const axleZ = makeMesh('cube_core_axle_z', axleGeo, matCoreMech);
    axleZ.rotation.x = Math.PI * 0.5;
    corePivot.add(axleY, axleX, axleZ);
    axleGeo.dispose();

    const coreGlowRingGeo = new THREE.TorusGeometry(L.rRing, 0.018 * S, 8, 24);
    const coreGlowRing = makeMesh('cube_core_mag_ring', coreGlowRingGeo, matCoreGlow, false);
    coreGlowRing.rotation.x = Math.PI * 0.5;
    coreGlowRing.position.set(0, L.step * 0.5, 0);
    corePivot.add(coreGlowRing);
    coreGlowRingGeo.dispose();

    // Articulated horizontal slice pivots (all zeroed in bind pose)
    const sliceBotPivot = markNamedPart(mountPivotAtLocal('slice_bot_pivot', animGroup, [0, L.cubeCenterY - L.step, 0], {
        role: 'rotary_slice', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const sliceMidPivot = markNamedPart(mountPivotAtLocal('slice_mid_pivot', animGroup, [0, L.cubeCenterY, 0], {
        role: 'rotary_slice', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const sliceTopPivot = markNamedPart(mountPivotAtLocal('slice_top_pivot', animGroup, [0, L.cubeCenterY + L.step, 0], {
        role: 'rotary_slice', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sliceTopOffset = makeOffsetGroup(sliceTopPivot, 'slice_top_offset', {
        rot: [0, THREE.MathUtils.degToRad(topTwistDeg), 0]
    });

    const sliceHosts = { '-1': sliceBotPivot, '0': sliceMidPivot, '1': sliceTopOffset };

    // Internal circular speedcube track hubs (embeds all cubies in each layer, zero floating)
    const trackProfile = [
        [0, -L.trackH * 0.5],
        [L.rTrack, -L.trackH * 0.5],
        [L.rTrack * 1.03, 0],
        [L.rTrack, L.trackH * 0.5],
        [0, L.trackH * 0.5]
    ];
    const trackGeo = makeLatheProfile(trackProfile, 16);
    for (const [layerKey, label] of [['-1', 'bot'], ['0', 'mid'], ['1', 'top']]) {
        const trackMesh = makeMesh(`cube_layer_track_${label}`, trackGeo, matCoreMech);
        sliceHosts[layerKey].add(trackMesh);
    }
    trackGeo.dispose();

    // Shared cubie and glossy tile geometries
    const cubieGeo = makeRoundedBox(L.cubieSize, L.cubieSize, L.cubieSize, L.rCubie, lodSeg(2, 1), 2.55);
    const tileZGeo = makeRoundedBox(L.tileW, L.tileW, L.tileThick, L.rTile, 1, 2.4);
    const tileXGeo = makeRoundedBox(L.tileThick, L.tileW, L.tileW, L.rTile, 1, 2.4);
    const tileYGeo = makeRoundedBox(L.tileW, L.tileThick, L.tileW, L.rTile, 1, 2.4);

    const tileOffset = L.cubieSize * 0.5 - L.tileThick * 0.5 + L.tileProtrude;
    let topCenterTile = null;

    for (const iy of [-1, 0, 1]) {
        const host = sliceHosts[String(iy)];
        for (const ix of [-1, 0, 1]) {
            for (const iz of [-1, 0, 1]) {
                if (ix === 0 && iy === 0 && iz === 0) continue;
                const tag = `${ix + 1}_${iy + 1}_${iz + 1}`;
                const cx = ix * L.step;
                const cz = iz * L.step;

                const cubie = makeMesh(`cubie_${tag}`, cubieGeo, matBody);
                cubie.position.set(cx, 0, cz);
                host.add(cubie);

                if (iy === 1) {
                    const t = makeMesh(`tile_u_${tag}`, tileYGeo, tileMats.white);
                    t.position.set(cx, tileOffset, cz);
                    host.add(t);
                    if (ix === 0 && iz === 0) topCenterTile = t;
                }
                if (iy === -1) {
                    const t = makeMesh(`tile_d_${tag}`, tileYGeo, tileMats.yellow);
                    t.position.set(cx, -tileOffset, cz);
                    host.add(t);
                }
                if (iz === 1) {
                    const t = makeMesh(`tile_f_${tag}`, tileZGeo, tileMats.green);
                    t.position.set(cx, 0, cz + tileOffset);
                    host.add(t);
                }
                if (iz === -1) {
                    const t = makeMesh(`tile_b_${tag}`, tileZGeo, tileMats.blue);
                    t.position.set(cx, 0, cz - tileOffset);
                    host.add(t);
                }
                if (ix === 1) {
                    const t = makeMesh(`tile_l_${tag}`, tileXGeo, tileMats.orange);
                    t.position.set(cx + tileOffset, 0, cz);
                    host.add(t);
                }
                if (ix === -1) {
                    const t = makeMesh(`tile_r_${tag}`, tileXGeo, tileMats.red);
                    t.position.set(cx - tileOffset, 0, cz);
                    host.add(t);
                }
            }
        }
    }

    cubieGeo.dispose();
    tileZGeo.dispose();
    tileXGeo.dispose();
    tileYGeo.dispose();

    // Top-center cap emblem decal
    if (topCenterTile) {
        const matCenterLogo = makeCanvasDecal('mat_cube_center_logo', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.strokeStyle = '#1F242C';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#1F242C';
            ctx2d.font = 'bold 92px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('3x3', cx, cy + 4, w * 0.56);
        }, {
            size: 256, clipCircle: true, roughness: 0.22,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
        });
        mountSurfaceDecal('cube_center_logo_decal', topCenterTile, matCenterLogo, [L.tileW * 0.66, L.tileW * 0.66], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: sliceTopOffset
        });
    }

    // Standard sockets & analytical colliders
    addSocket('label_anchor', animGroup, [0, L.cubeTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });

    addAutoCollider([sliceBotPivot, sliceMidPivot, sliceTopPivot], {
        name: 'col_rubiks_cube', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    if (standBase) {
        addAutoCollider(standBase, {
            name: 'col_cube_stand', type: 'box', parentNode: animGroup, layer: 'prop'
        });
    }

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