// Asset: modular_ice_wall_block | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked glacial dungeon wall block with 3-tier permafrost dado, carved ice courses, dual alcoves, and optional crystal/icicle crown.

export const meta = {
    id: 'modular_ice_wall_block',
    name: 'Modular Ice Wall Block',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'elemental_barrier'],
    sceneTags: ['ice', 'glacial', 'frost', 'dungeon', 'wall', 'modular', 'crystal', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_violet', 'frostbite_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        courseRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'icicle_crown', options: ['icicle_crown', 'battlement_crest', 'flat_glacier'] },
        hasCrystalCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacier Icicle Wall',
            values: { colorway: 'glacier_cyan', accentColor: '', wallHeight: 3.0, courseRows: 3, topTrimStyle: 'icicle_crown', hasCrystalCluster: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Frost Block',
            values: { colorway: 'frostbite_slate', accentColor: '', wallHeight: 2.6, courseRows: 2, topTrimStyle: 'flat_glacier', hasCrystalCluster: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Ice Battlement',
            values: { colorway: 'glacier_cyan', accentColor: '', wallHeight: 3.4, courseRows: 4, topTrimStyle: 'battlement_crest', hasCrystalCluster: true, nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Runic Night',
            values: { colorway: 'aurora_violet', accentColor: '#00E5FF', wallHeight: 3.0, courseRows: 4, topTrimStyle: 'icicle_crown', hasCrystalCluster: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Slate Fortress Crest',
            values: { colorway: 'frostbite_slate', accentColor: '#7CE8FF', wallHeight: 3.2, courseRows: 3, topTrimStyle: 'battlement_crest', hasCrystalCluster: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_ice_arch_gate', 'glacial_crystal_pillar', 'frost_brazier_sconce', 'frozen_dungeon_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'frostbite_slate'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const courseRows = clampInt(options.courseRows, 2, 4, 3);
    const topTrimStyle = pick(options.topTrimStyle, ['icicle_crown', 'battlement_crest', 'flat_glacier'], 'icicle_crown');
    const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, courseRows, topTrimStyle, hasCrystalCluster, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: {
            ice: '#7EC8E3', trim: '#5399B8', snow: '#EAF4FA', crystal: '#A6F0FF', iron: '#384654', rune: '#00E5FF'
        },
        aurora_violet: {
            ice: '#7689C9', trim: '#525E96', snow: '#E4EAF8', crystal: '#B8B5FF', iron: '#35384D', rune: '#7B61FF'
        },
        frostbite_slate: {
            ice: '#6D8394', trim: '#4A5D6C', snow: '#DCE6EE', crystal: '#9AD4E8', iron: '#2E3640', rune: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const runeHex = resolveHex(accentColor, pal.rune);

    const dadoH = 0.44;
    const corniceH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH;
    const alcoveH = clamp(shaftH * 0.50, 0.96, 1.38, 1.12);
    const alcoveY = dadoH + shaftH * 0.44;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        corniceH,
        shaftH,
        pilasterX: 0.85,
        pilasterW: 0.18,
        alcoveW: 0.78,
        alcoveH,
        alcoveD: 0.10,
        alcoveY,
        friezeY: wallHeight - corniceH - 0.22,
        courseRows,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matIceCore = makeMat('mat_ice_core', 'primary_surface', {
        color: pal.ice, roughness: 0.26, metalness: 0.08,
        clearcoat: 0.65, clearcoatRoughness: 0.14,
        microKind: 'stone', aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matIceTrim = makeMat('mat_ice_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.06,
        clearcoat: 0.42, clearcoatRoughness: 0.22,
        microKind: 'stone', aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matSnowFrost = makeMat('mat_snow_frost', 'stone_mineral', {
        color: pal.snow, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matIceCrystal = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false,
        clearcoat: 0.85, clearcoatRoughness: 0.08, aoMode: 'cool'
    });
    const matFrostIron = makeMat('mat_frost_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', aoMode: 'cool'
    });
    const matRuneGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.05,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matFrostSeal = makeCanvasDecal('mat_frost_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B4257';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#B8F2FF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.024;
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const x2 = cx + Math.cos(ang) * rOuter * 0.72;
            const y2 = cy + Math.sin(ang) * rOuter * 0.72;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            const mx = cx + Math.cos(ang) * rOuter * 0.44;
            const my = cy + Math.sin(ang) * rOuter * 0.44;
            for (const sgn of [-1, 1]) {
                const bx = mx + Math.cos(ang + sgn * 0.65) * rOuter * 0.20;
                const by = my + Math.sin(ang + sgn * 0.65) * rOuter * 0.20;
                ctx.beginPath();
                ctx.moveTo(mx, my);
                ctx.lineTo(bx, by);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#E8FCFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_ice_core) matByName.mat_ice_core.color.set(p.ice);
        if (matByName.mat_ice_trim) matByName.mat_ice_trim.color.set(p.trim);
        if (matByName.mat_snow_frost) matByName.mat_snow_frost.color.set(p.snow);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.crystal);
        if (matByName.mat_frost_iron) matByName.mat_frost_iron.color.set(p.iron);
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(r);
            setDayEmissive(matByName.mat_rune_glow, r, 0.28);
            setNightEmissive(matByName.mat_rune_glow, r, 1.55);
        }
        if (matByName.mat_frost_seal_decal) {
            setDayEmissive(matByName.mat_frost_seal_decal, r, 0.12);
            setNightEmissive(matByName.mat_frost_seal_decal, r, 0.85);
        }
    });

    // Primary 3-tier 2.000m seamless structure (flatAxes: ['x'] on mating faces, stepped Z per tier)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_base_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matSnowFrost
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matIceCore
    ));
    coreShaft.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matIceTrim
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCap);

    // Sculpted top snowdrift for rich top-down silhouette (inset strictly within x in [-0.98, +0.98])
    const topSnowGeo = makeSmoothBlob(0.18, {
        wSeg: 14, hSeg: 8, amp: 0.12, freq: 2.4,
        scaleX: 5.2, scaleY: 0.36, scaleZ: 1.05, seed: 19
    });
    const topSnow = markNamedPart(makeMesh('wall_snow_drift_top', topSnowGeo, matSnowFrost));
    topSnow.position.set(0, L.wallH + 0.012, 0);
    animGroup.add(topSnow);

    // Side pilasters, stepped boots, capitals, and frost-iron tension clamps (inset |x| <= 0.96)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH, L.wallD + 0.08, 0.016, 2, L.smoothness));
    const pilasterBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, L.dadoH - 0.02, L.wallD + 0.10, 0.016, 2, L.smoothness));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, L.corniceH - 0.03, L.wallD + 0.11, 0.016, 2, L.smoothness));
    const clampBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.03, 0.075, L.wallD + 0.12, 0.010, 1, 2.6));
    const rRivet = 0.016;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, 0.022, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matIceTrim));
        pilaster.position.set(px, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(pilaster);

        const pBase = makeMesh(`wall_pilaster_base_${tag}`, pilasterBaseGeo, matIceTrim);
        pBase.position.set(px, (L.dadoH - 0.02) * 0.5, 0);
        animGroup.add(pBase);

        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matSnowFrost);
        pCap.position.set(px, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(pCap);

        for (const [ci, cy] of [[1, L.dadoH + 0.16], [2, L.wallH - L.corniceH - 0.16]]) {
            const band = makeMesh(`wall_iron_clamp_${tag}_${ci}`, clampBandGeo, matFrostIron);
            band.position.set(px, cy, 0);
            animGroup.add(band);

            for (const zSgn of [-1, 1]) {
                const rivet = makeMesh(`wall_clamp_rivet_${tag}_${ci}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matFrostIron);
                rivet.position.set(px, cy, zSgn * (L.wallD * 0.5 + 0.062));
                animGroup.add(rivet);
            }
        }
    }
    pilasterGeo.dispose();
    pilasterBaseGeo.dispose();
    pilasterCapGeo.dispose();
    clampBandGeo.dispose();
    rivetGeo.dispose();

    // Dual recessed alcoves (front +Z and back -Z) proud of coreShaft for zero Z-fighting
    const alcoveZ = L.wallD * 0.5 + L.alcoveD * 0.5 - 0.016;
    const frontAlcove = markNamedPart(makeMesh(
        'wall_front_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.065, 0.064, 0.012, { face: '+z' }),
        matIceTrim
    ));
    frontAlcove.position.set(0, L.alcoveY, alcoveZ);
    animGroup.add(frontAlcove);

    const backAlcove = markNamedPart(makeMesh(
        'wall_back_alcove',
        makeRecessedPanel(L.alcoveW * 0.92, L.alcoveH * 0.88, L.alcoveD, 0.060, 0.060, 0.012, { face: '-z' }),
        matIceTrim
    ));
    backAlcove.position.set(0, L.alcoveY, -alcoveZ);
    animGroup.add(backAlcove);

    // Unobstructed upper frieze medallion plaque + circular frost-rune canvas decal
    const rMedallion = 0.115;
    const medallionGeo = makeLatheProfile([
        [0, 0], [rMedallion, 0], [rMedallion, 0.022], [rMedallion * 0.88, 0.032], [0, 0.032]
    ], 18);
    medallionGeo.rotateX(Math.PI * 0.5);
    const friezeMedallion = markNamedPart(makeMesh('wall_frieze_medallion', medallionGeo, matFrostIron));
    friezeMedallion.position.set(0, L.friezeY, L.wallD * 0.5 - 0.008);
    animGroup.add(friezeMedallion);

    mountSurfaceDecal('wall_frost_seal_decal', friezeMedallion, matFrostSeal, [rMedallion * 1.62, rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Structure knob: sculpted faceted ice-block courses flanking both front and back faces
    const courseSpanH = L.shaftH - 0.24;
    const rowStep = courseSpanH / L.courseRows;
    const blockH = clamp(rowStep * 0.54, 0.14, 0.28, 0.20);
    const iceBlockGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.28, blockH, 0.044, 0.010, 1, 2.3)));

    for (let r = 0; r < L.courseRows; r++) {
        const yRow = L.dadoH + 0.12 + (r + 0.5) * rowStep;
        const xJitter = (r % 2 === 0 ? 0.035 : -0.035);
        for (const sgn of [-1, 1]) {
            const xPos = sgn * (0.56 + xJitter * 0.5);
            for (const zSgn of [1, -1]) {
                const faceTag = zSgn > 0 ? 'f' : 'b';
                const sideTag = sgn > 0 ? 'l' : 'r';
                const blk = makeMesh(`wall_ice_block_${faceTag}_${r + 1}_${sideTag}`, iceBlockGeo, r % 2 === 0 ? matIceCore : matIceTrim);
                blk.position.set(xPos, yRow, zSgn * (L.wallD * 0.5 + 0.008));
                blk.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04);
                animGroup.add(blk);
            }
        }
    }
    iceBlockGeo.dispose();

    // Base snowdrift banks along front and back dado corners (embedded cleanly into floor and dado)
    const driftOffsets = [[-0.64, 0.21, 1.05], [0.62, 0.20, 0.92], [-0.58, -0.21, 0.95], [0.66, -0.21, 1.08]];
    for (let i = 0; i < driftOffsets.length; i++) {
        const [dx, dz, sx] = driftOffsets[i];
        const driftGeo = makeSmoothBlob(0.14, {
            wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2,
            scaleX: 1.55 * sx, scaleY: 0.62, scaleZ: 0.78, seed: 31 + i * 7
        });
        const drift = makeMesh(`wall_snow_mound_${i + 1}`, driftGeo, matSnowFrost);
        drift.position.set(dx, 0.07, dz);
        animGroup.add(drift);
    }

    // Structure knob: topTrimStyle (icicle_crown | battlement_crest | flat_glacier)
    if (topTrimStyle === 'icicle_crown') {
        const icicleSpecs = [
            [-0.72, 0.24, 0.036], [-0.36, 0.34, 0.044], [0.04, 0.28, 0.040],
            [0.40, 0.36, 0.046], [0.74, 0.22, 0.034]
        ];
        for (const zSgn of [1, -1]) {
            const faceTag = zSgn > 0 ? 'f' : 'b';
            for (let i = 0; i < icicleSpecs.length; i++) {
                const [ix, iLen, rIcicle] = icicleSpecs[i];
                const lenUse = zSgn > 0 ? iLen : iLen * 0.82;
                const icGeo = makeFaceted(makeLatheProfile([
                    [0, 0.02], [rIcicle, 0.015], [rIcicle * 0.72, -lenUse * 0.34],
                    [rIcicle * 0.30, -lenUse * 0.76], [0, -lenUse]
                ], 6));
                const ic = makeMesh(`wall_icicle_${faceTag}_${i + 1}`, icGeo, matIceCrystal);
                ic.position.set(ix * (zSgn > 0 ? 1 : -1), L.wallH - L.corniceH + 0.01, zSgn * (L.wallD * 0.5 + 0.024));
                ic.rotation.z = (rand() - 0.5) * 0.05;
                animGroup.add(ic);
            }
        }
    } else if (topTrimStyle === 'battlement_crest') {
        const merlonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.22, 0], [0.22, 0], [0.18, 0.28], [0, 0.36], [-0.18, 0.28]],
            L.wallD + 0.02, 0.014, { axis: 'z', cornerRadius: 0.014 }
        ));
        const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.028, 0.01], [0.018, 0.07], [0, 0.11]
        ], 8));
        for (const [mi, mx] of [[1, -0.66], [2, 0.0], [3, 0.66]]) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi}`, merlonGeo, matIceCore));
            merlon.position.set(mx, L.wallH - 0.02, 0);
            animGroup.add(merlon);

            const pin = makeMesh(`wall_merlon_finial_${mi}`, pinGeo, matFrostIron);
            pin.position.set(mx, L.wallH + 0.33, 0);
            animGroup.add(pin);
        }
        merlonGeo.dispose();
        pinGeo.dispose();
    } else {
        const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.075, L.wallD + 0.04, 0.014, 2, L.smoothness));
        const capRail = markNamedPart(makeMesh('wall_glacier_coping', capRailGeo, matIceCore));
        capRail.position.set(0, L.wallH + 0.025, 0);
        animGroup.add(capRail);
    }

    // Structure knob: hasCrystalCluster (central arcane frost-core in alcove + asymmetric lower-right crystal cluster + rear shard)
    if (hasCrystalCluster) {
        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.08, 0.10, 0.012, 1, 2.5));
        const cradle = markNamedPart(makeMesh('alcove_crystal_cradle', cradleGeo, matFrostIron));
        cradle.position.set(0, L.alcoveY - L.alcoveH * 0.5 + 0.085, L.wallD * 0.5 + 0.045);
        animGroup.add(cradle);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.alcoveY - L.alcoveH * 0.5 + 0.10, L.wallD * 0.5 + 0.048], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] }
        }));

        const rCore = 0.075;
        const coreH = clamp(L.alcoveH * 0.52, 0.44, 0.66, 0.54);
        const mainShardGeo = makeFaceted(makeLatheProfile([
            [0, -0.02], [rCore * 0.72, 0.04], [rCore, coreH * 0.48], [rCore * 0.58, coreH * 0.84], [0, coreH]
        ], 6));
        const mainShard = markNamedPart(makeMesh('alcove_crystal_shell', mainShardGeo, matIceCrystal));
        corePivot.add(mainShard);

        const innerCoreGeo = makeFaceted(makeLatheProfile([
            [0, 0.02], [rCore * 0.36, 0.08], [rCore * 0.46, coreH * 0.46], [rCore * 0.24, coreH * 0.78], [0, coreH * 0.88]
        ], 6));
        const innerCore = markNamedPart(makeMesh('alcove_rune_core', innerCoreGeo, matRuneGlow, false));
        corePivot.add(innerCore);

        const sideShardGeo = makeFaceted(makeLatheProfile([
            [0, -0.02], [0.048, 0.03], [0.056, 0.20], [0.032, 0.34], [0, 0.40]
        ], 6));
        for (const [si, sx, rz] of [[1, -0.075, 0.24], [2, 0.078, -0.22]]) {
            const sideShard = makeMesh(`alcove_crystal_side_${si}`, sideShardGeo, matIceCrystal);
            sideShard.position.set(sx, 0.01, -0.008);
            sideShard.rotation.set(0.08, si * 0.9, rz);
            corePivot.add(sideShard);
        }
        sideShardGeo.dispose();

        // Asymmetric hero base crystal cluster on viewer-right front dado (inset |x| <= 0.76)
        const baseClusterSpecs = [
            [-0.54, 0.34, 0.058, 0.16, 0.22],
            [-0.45, 0.24, 0.044, 0.26, -0.18],
            [-0.61, 0.20, 0.038, 0.12, 0.36]
        ];
        for (let i = 0; i < baseClusterSpecs.length; i++) {
            const [cx, ch, rCrystal, rx, rz] = baseClusterSpecs[i];
            const cGeo = makeFaceted(makeLatheProfile([
                [0, -0.04], [rCrystal * 0.85, 0.02], [rCrystal, ch * 0.56], [0, ch]
            ], 6));
            const cMesh = makeMesh(`base_crystal_shard_${i + 1}`, cGeo, i === 0 ? matIceCrystal : matIceCore);
            cMesh.position.set(cx, L.dadoH - 0.05, L.wallD * 0.5 + 0.035);
            cMesh.rotation.set(rx, i * 0.8, rz);
            animGroup.add(cMesh);
        }

        // Rear alcove frost shard for back-3/4 visual richness
        const rearShardGeo = makeFaceted(makeLatheProfile([
            [0, -0.02], [0.052, 0.04], [0.062, 0.26], [0, 0.42]
        ], 6));
        const rearShard = makeMesh('back_alcove_crystal', rearShardGeo, matIceCrystal);
        rearShard.position.set(0, L.alcoveY - L.alcoveH * 0.42, -(L.wallD * 0.5 + 0.035));
        rearShard.rotation.x = -0.10;
        animGroup.add(rearShard);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_ice_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}