// Asset: modular_stone_floor_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m x 2.000m top-center modular stone floor tile with 3 masonry patterns, recessed iron drain grate, and corner hardware.

export const meta = {
    id: 'modular_stone_floor_tile',
    name: 'Modular Stone Floor Tile',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'tile', 'stone', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        tilePattern: { type: 'select', group: 'structure', default: 'ashlar_grid', options: ['ashlar_grid', 'herringbone_courtyard', 'framed_medallion'] },
        hasCenterGrate: { type: 'boolean', group: 'structure', default: true },
        hasCornerStuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Grate Tile',
            values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.22, tilePattern: 'ashlar_grid', hasCenterGrate: true, hasCornerStuds: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Ashlar',
            values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.16, tilePattern: 'ashlar_grid', hasCenterGrate: false, hasCornerStuds: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Keep Medallion',
            values: { colorway: 'sandstone_keep', accentColor: '', slabThickness: 0.30, tilePattern: 'framed_medallion', hasCenterGrate: true, hasCornerStuds: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Vault Night',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', slabThickness: 0.24, tilePattern: 'framed_medallion', hasCenterGrate: true, hasCornerStuds: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Courtyard Tile',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', slabThickness: 0.20, tilePattern: 'herringbone_courtyard', hasCenterGrate: false, hasCornerStuds: true, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'dungeon_stone_corner_pillar', 'dungeon_iron_brazier', 'dungeon_stone_stair_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.16, 0.30, 0.22);
    const tilePattern = pick(options.tilePattern, ['ashlar_grid', 'herringbone_courtyard', 'framed_medallion'], 'ashlar_grid');
    const hasCenterGrate = options.hasCenterGrate !== undefined ? Boolean(options.hasCenterGrate) : true;
    const hasCornerStuds = options.hasCornerStuds !== undefined ? Boolean(options.hasCornerStuds) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, tilePattern, hasCenterGrate, hasCornerStuds, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#737C89', stoneAlt: '#5D6673', mortar: '#3F4651', iron: '#343B45', brass: '#C99848', moss: '#4C6E48', glow: '#FF9E2C' },
        sandstone_keep: { stone: '#C4A87E', stoneAlt: '#AC8F65', mortar: '#7D6648', iron: '#3B3F47', brass: '#D6A64E', moss: '#6B7E45', glow: '#FF9E2C' },
        mossy_ruin: { stone: '#647269', stoneAlt: '#505E56', mortar: '#39443E', iron: '#31383F', brass: '#B8954E', moss: '#4E8A47', glow: '#3FB950' },
        obsidian_vault: { stone: '#454B57', stoneAlt: '#363C47', mortar: '#252A33', iron: '#2A303A', brass: '#D4A24C', moss: '#3E5E58', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        mortarBedH: 0.056,
        mortarTopY: -0.026,
        paverH: 0.036,
        paverGap: 0.024,
        outerBound: 0.992,
        grateOuter: 0.62,
        grateInner: 0.50,
        gratePitH: 0.072,
        rBolt: 0.018,
        rRivet: 0.022,
        rPebble: 0.016,
        rMedallion: 0.43,
        smooth: roleProfile.smoothness || 2.45
    });

    const aoRange = [-L.slabH, 0.02];
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange, weathering: roleProfile.weatheringPreset
    });
    const matStoneAlt = makeMat('mat_tile_stone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.86, metalness: 0.03, aoYRange: aoRange, weathering: roleProfile.weatheringPreset
    });
    const matMortar = makeMat('mat_tile_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.91, metalness: 0.01, aoYRange: aoRange
    });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoYRange: aoRange
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_tile_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_tile_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCarving = makeCanvasDecal('mat_tile_carving', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(30, 34, 42, 0.72)';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const r0 = i % 2 === 0 ? rOuter * 0.22 : rOuter * 0.52;
            const r1 = rOuter * 0.94;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(212, 162, 76, 0.42)';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.82, metalness: 0.08, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_stone_alt) matByName.mat_tile_stone_alt.color.set(p.stoneAlt);
        if (matByName.mat_tile_mortar) matByName.mat_tile_mortar.color.set(p.mortar);
        if (matByName.mat_tile_iron) matByName.mat_tile_iron.color.set(p.iron);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_moss) matByName.mat_tile_moss.color.set(p.moss);
        if (matByName.mat_tile_emissive) {
            matByName.mat_tile_emissive.color.set(g);
            setDayEmissive(matByName.mat_tile_emissive, g, 0.25);
            setNightEmissive(matByName.mat_tile_emissive, g, 1.55);
        }
    });

    // 1. Structural 2.000m x 2.000m mating mortar bed + stepped lower foundation slab
    const mortarBedGeo = new THREE.BoxGeometry(L.tileW, L.mortarBedH, L.tileD);
    const mortarBed = markNamedPart(makeMesh('floor_mortar_bed', mortarBedGeo, matMortar));
    mortarBed.position.set(0, L.mortarTopY - L.mortarBedH * 0.5, 0);
    animGroup.add(mortarBed);
    mortarBedGeo.dispose();

    const foundH = Math.max(0.04, L.slabH - (L.mortarBedH - L.mortarTopY));
    const foundGeo = new THREE.BoxGeometry(1.984, foundH, 1.984);
    const foundation = markNamedPart(makeMesh('floor_foundation_slab', foundGeo, matStoneAlt));
    foundation.position.set(0, (L.mortarTopY - L.mortarBedH) - foundH * 0.5, 0);
    animGroup.add(foundation);
    foundGeo.dispose();

    const ledgeY = L.mortarTopY - L.mortarBedH - 0.014;
    const ledgeNSGeo = makeRoundedBox(1.86, 0.022, 0.012, 0.004, 1, L.smooth);
    const ledgeEWGeo = makeRoundedBox(0.012, 0.022, 1.86, 0.004, 1, L.smooth);
    for (const [tag, x, z, isNS] of [['n', 0, -0.990, true], ['s', 0, 0.990, true], ['w', -0.990, 0, false], ['e', 0.990, 0, false]]) {
        const ledge = makeMesh(`floor_side_ledge_${tag}`, isNS ? ledgeNSGeo : ledgeEWGeo, matStone);
        ledge.position.set(x, ledgeY, z);
        animGroup.add(ledge);
    }
    ledgeNSGeo.dispose();
    ledgeEWGeo.dispose();

    // Helper: create a sculpted flagstone paver seated at y = 0 (embedded 10mm into mortar bed)
    const addPaver = (name, cx, cz, w, d, useAlt, rotY = 0) => {
        const hVar = (rand() - 0.5) * 0.004;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(w, L.paverH, d, 0.011, 2, L.smooth));
        const pMesh = makeMesh(name, pGeo, useAlt ? matStoneAlt : matStone);
        pMesh.position.set(cx, -L.paverH * 0.5 + hVar, cz);
        pMesh.rotation.set((rand() - 0.5) * 0.016, rotY, (rand() - 0.5) * 0.016);
        animGroup.add(pMesh);
        pGeo.dispose();
        return pMesh;
    };

    // 2. Outer ring of 12 sculpted flagstones (4x4 outer perimeter, strictly inside [-0.992, +0.992])
    const cellSpan = (L.outerBound * 2) / 4;
    const basePaverW = cellSpan - L.paverGap;
    let outerIdx = 0;
    for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
            const isCenter2x2 = (r === 1 || r === 2) && (c === 1 || c === 2);
            if (isCenter2x2) continue;
            outerIdx++;
            const cx = -L.outerBound + cellSpan * (c + 0.5);
            const cz = -L.outerBound + cellSpan * (r + 0.5);
            const useAlt = (r + c) % 2 === 1;
            addPaver(`paver_outer_${outerIdx}`, cx, cz, basePaverW, basePaverW, useAlt);
        }
    }

    // 3. Center 2x2 bay ([-0.496, +0.496]): recessed drain grate OR pattern-specific masonry
    let heroCenterMesh = null;
    if (hasCenterGrate) {
        const curbLenLong = 0.968;
        const curbLenShort = 0.628;
        const curbThick = 0.162;
        addPaver('grate_curb_n', 0, -0.405, curbLenLong, curbThick, true);
        addPaver('grate_curb_s', 0, 0.405, curbLenLong, curbThick, true);
        addPaver('grate_curb_w', -0.405, 0, curbThick, curbLenShort, false);
        addPaver('grate_curb_e', 0.405, 0, curbThick, curbLenShort, false);

        const pitGeo = makeRecessedPanel(L.grateOuter, L.gratePitH, L.grateOuter, 0.044, 0.054, 0.008, { upAxis: '+y' });
        const pitMesh = markNamedPart(makeMesh('grate_recess_pit', pitGeo, matMortar));
        pitMesh.position.set(0, -L.gratePitH * 0.5, 0);
        animGroup.add(pitMesh);
        pitGeo.dispose();

        const coreGeo = makeRoundedBox(0.46, 0.012, 0.46, 0.005, 1, 2.4);
        const coreMesh = markNamedPart(makeMesh('grate_arcane_core', coreGeo, matGlow, false));
        coreMesh.position.set(0, -0.046, 0);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const frameNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.018, 0.036, 0.005, 1, 2.6));
        const frameEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.018, 0.488, 0.005, 1, 2.6));
        for (const [tag, x, z, isNS] of [['n', 0, -0.262, true], ['s', 0, 0.262, true], ['w', -0.262, 0, false], ['e', 0.262, 0, false]]) {
            const fm = makeMesh(`grate_frame_${tag}`, isNS ? frameNSGeo : frameEWGeo, matIron);
            fm.position.set(x, -0.005, z);
            animGroup.add(fm);
        }
        frameNSGeo.dispose();
        frameEWGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.014, 0.484, 0.004, 1, 2.5));
        for (let i = 0; i < 5; i++) {
            const bx = -0.18 + i * 0.09;
            const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(bx, -0.005, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = makeRoundedBox(0.484, 0.012, 0.020, 0.003, 1, 2.4);
        for (const [ci, cz] of [[1, -0.13], [2, 0.13]]) {
            const cb = makeMesh(`grate_cross_${ci}`, crossGeo, matIron);
            cb.position.set(0, -0.019, cz);
            animGroup.add(cb);
        }
        crossGeo.dispose();

        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.014, 6);
        let bIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                bIdx++;
                const bolt = makeMesh(`grate_bolt_${bIdx}`, boltGeo, matBrass);
                bolt.position.set(sx * 0.258, 0.005, sz * 0.258);
                animGroup.add(bolt);
            }
        }
        boltGeo.dispose();
    } else if (tilePattern === 'framed_medallion') {
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            octPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
        }
        const octGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.paverH, 0.009, { axis: 'y', cornerRadius: 0.012 }));
        heroCenterMesh = markNamedPart(makeMesh('center_medallion_stone', octGeo, matStoneAlt));
        heroCenterMesh.position.set(0, -L.paverH * 0.5, 0);
        animGroup.add(heroCenterMesh);
        octGeo.dispose();

        const wedgePts = [[0.20, 0.47], [0.47, 0.47], [0.47, 0.20]];
        const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.paverH, 0.008, { axis: 'y', cornerRadius: 0.008 }));
        const wedgeRots = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
        for (let i = 0; i < 4; i++) {
            const wMesh = makeMesh(`medallion_wedge_${i + 1}`, wedgeGeo, matStone);
            wMesh.position.set(0, -L.paverH * 0.5, 0);
            wMesh.rotation.y = wedgeRots[i];
            animGroup.add(wMesh);
        }
        wedgeGeo.dispose();

        mountSurfaceDecal('center_rune_carving', heroCenterMesh, matCarving, [0.68, 0.68], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    } else if (tilePattern === 'herringbone_courtyard') {
        const hbLong = 0.462;
        const hbShort = 0.218;
        const quadrants = [
            { qx: -0.245, qz: -0.245, horiz: true },
            { qx: 0.245, qz: -0.245, horiz: false },
            { qx: -0.245, qz: 0.245, horiz: false },
            { qx: 0.245, qz: 0.245, horiz: true }
        ];
        let hbIdx = 0;
        for (const q of quadrants) {
            for (const sgn of [-1, 1]) {
                hbIdx++;
                const cx = q.horiz ? q.qx : q.qx + sgn * 0.122;
                const cz = q.horiz ? q.qz + sgn * 0.122 : q.qz;
                const w = q.horiz ? hbLong : hbShort;
                const d = q.horiz ? hbShort : hbLong;
                addPaver(`paver_herringbone_${hbIdx}`, cx, cz, w, d, hbIdx % 2 === 0);
            }
        }
    } else {
        const subCells = [
            { x: -0.245, z: -0.245, w: 0.468, d: 0.468, alt: false },
            { x: 0.245, z: -0.245, w: 0.468, d: 0.468, alt: true },
            { x: -0.245, z: 0.245, w: 0.468, d: 0.468, alt: true },
            { x: 0.245, z: 0.245, w: 0.468, d: 0.468, alt: false }
        ];
        for (let i = 0; i < subCells.length; i++) {
            const sc = subCells[i];
            const pm = addPaver(`paver_center_${i + 1}`, sc.x, sc.z, sc.w, sc.d, sc.alt);
            if (i === 0) heroCenterMesh = pm;
        }
        if (heroCenterMesh) {
            mountSurfaceDecal('center_stone_sigil', heroCenterMesh, matCarving, [0.34, 0.34], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
            });
        }
    }

    // 4. Optional forged iron corner anchor plates, chunky brass rivets & side masonry ties
    if (hasCornerStuds) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.012, 0.14, 0.005, 1, 2.5));
        const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.014, 6);
        let cIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                cIdx++;
                const plate = markNamedPart(makeMesh(`corner_iron_plate_${cIdx}`, plateGeo, matIron));
                plate.position.set(sx * 0.87, 0.002, sz * 0.87);
                animGroup.add(plate);

                const rivet = makeMesh(`corner_brass_rivet_${cIdx}`, rivetGeo, matBrass);
                rivet.position.set(sx * 0.87, 0.011, sz * 0.87);
                animGroup.add(rivet);
            }
        }
        plateGeo.dispose();
        rivetGeo.dispose();
    }

    // 5. Tertiary organic mortar seam pebbles / moss tufts (embedded 8mm into mortar joints)
    const pebbleCoords = [
        [-0.495, -0.495], [0.495, -0.495], [-0.495, 0.495], [0.495, 0.495],
        [0.0, -0.962], [0.0, 0.962]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const isMoss = colorway === 'mossy_ruin' || i % 2 === 0;
        const pGeo = makeSmoothBlob(L.rPebble * (0.85 + rand() * 0.45), {
            wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: i * 17 + 5
        });
        const pMesh = makeMesh(`mortar_tuft_${i + 1}`, pGeo, isMoss ? matMoss : matStoneAlt);
        pMesh.position.set(pebbleCoords[i][0], -0.022, pebbleCoords[i][1]);
        pMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_floor_tile', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}