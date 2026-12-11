// Asset: food_cans | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Stylized pantry food cans cluster with corrugated tin ribs, printed labels, pull-tabs, openable lid & tasting spoon.
export const meta = {
    id: 'food_cans',
    name: 'Food Cans',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'cans', 'pantry', 'ration', 'tin', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavorSet: { type: 'select', group: 'style', default: 'classic_pantry', options: ['classic_pantry', 'camping_ration', 'sweet_orchard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        stackLayout: { type: 'select', group: 'structure', default: 'cluster_3', options: ['single', 'cluster_3', 'pyramid_4'] },
        hasOpenLid: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pantry Trio', values: { flavorSet: 'classic_pantry', accentColor: '', canHeight: 1.0, stackLayout: 'cluster_3', hasOpenLid: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Squat Tin', values: { flavorSet: 'camping_ration', accentColor: '', canHeight: 0.78, stackLayout: 'single', hasOpenLid: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Orchard Pyramid', values: { flavorSet: 'sweet_orchard', accentColor: '', canHeight: 1.20, stackLayout: 'pyramid_4', hasOpenLid: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Campfire Ration Trio', values: { flavorSet: 'camping_ration', accentColor: '#FF9E2C', canHeight: 1.05, stackLayout: 'cluster_3', hasOpenLid: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sealed Tall Stack', values: { flavorSet: 'classic_pantry', accentColor: '#2F6FD6', canHeight: 1.22, stackLayout: 'pyramid_4', hasOpenLid: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pantry_glass_jar', 'wooden_crate_provisions', 'campfire_stew_pot', 'artisan_bread_loaf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavorSet = pick(options.flavorSet, ['classic_pantry', 'camping_ration', 'sweet_orchard'], 'classic_pantry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canHeight = clamp(options.canHeight, 0.78, 1.25, 1.0);
    const stackLayout = pick(options.stackLayout, ['single', 'cluster_3', 'pyramid_4'], 'cluster_3');
    const hasOpenLid = options.hasOpenLid !== undefined ? Boolean(options.hasOpenLid) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavorSet, accentColor, canHeight, stackLayout, hasOpenLid, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_pantry: {
            heroLabel: '#C93B4B', heroCream: '#FFF6E5', comp2Label: '#E6A832', comp3Label: '#3B8C5A', comp4Label: '#2F6FD6',
            broth: '#C8422B', chunk: '#E07A3A', herb: '#469A42', badge: '#FF9E2C', title: 'TOMATO SOUP', sub: 'PRIME PANTRY'
        },
        camping_ration: {
            heroLabel: '#4A6B46', heroCream: '#F4EBD6', comp2Label: '#B86B32', comp3Label: '#37587A', comp4Label: '#8C4435',
            broth: '#9E4C24', chunk: '#C8783A', herb: '#5A8F44', badge: '#FF9E2C', title: 'CAMP STEW', sub: 'FIELD RATION'
        },
        sweet_orchard: {
            heroLabel: '#E66A4A', heroCream: '#FFF8EB', comp2Label: '#8C4A7E', comp3Label: '#D99B38', comp4Label: '#3E8A78',
            broth: '#F2A83B', chunk: '#FFBE55', herb: '#4E9E52', badge: '#FF6B8B', title: 'SWEET PEACH', sub: 'ORCHARD GOLD'
        }
    };
    const pal = PALETTES[flavorSet] || PALETTES.classic_pantry;
    const heroLabelHex = resolveHex(accentColor, pal.heroLabel);
    const badgeHex = resolveHex(accentColor, pal.badge);

    const L = strictLayout({
        S,
        rCan: 0.094 * S,
        canH: 0.245 * canHeight * S,
        can2H: 0.215 * canHeight * S,
        can3H: 0.200 * canHeight * S,
        can4H: 0.195 * canHeight * S,
        rRim: 0.098 * S,
        rLabel: 0.099 * S,
        rimH: 0.012 * S,
        lidRecess: 0.011 * S,
        openDepth: 0.052 * S,
        openerLen: 0.092 * S
    });

    const matTin = makeMat('mat_can_tin', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLidAlum = makeMat('mat_can_lid_alum', 'secondary_trim', {
        color: '#D6DFE8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLabelHero = makeMat('mat_label_hero', 'primary_surface', {
        color: heroLabelHex, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matLabelComp2 = makeMat('mat_label_comp2', 'cloth_accent', {
        color: pal.comp2Label, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matLabelComp3 = makeMat('mat_label_comp3', 'cloth_accent', {
        color: pal.comp3Label, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matLabelComp4 = makeMat('mat_label_comp4', 'cloth_accent', {
        color: pal.comp4Label, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matBroth = makeMat('mat_food_broth', 'organic_skin', {
        color: pal.broth, roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });
    const matChunk = makeMat('mat_food_chunk', 'organic_skin', {
        color: pal.chunk, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matHerb = makeMat('mat_food_herb', 'organic_skin', {
        color: pal.herb, roughness: 0.56, metalness: 0.0, aoMode: 'warm'
    });
    const matWood = makeMat('mat_spoon_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matDarkSteel = makeMat('mat_opener_steel', 'metal_hardware', {
        color: '#46505C', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matBadgeGlow = makeMat('mat_fresh_badge', 'emissive_core', {
        color: badgeHex, roughness: 0.24, metalness: 0.35,
        emissive: badgeHex, emissiveIntensity: nightMode ? 1.25 : 0.0,
        dayEmissive: badgeHex, dayEmissiveIntensity: 0.0,
        nightEmissive: badgeHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_can_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.heroCream;
        ctx.fillRect(12, 16, w - 24, h - 32);
        ctx.fillStyle = heroLabelHex;
        ctx.fillRect(12, 16, w - 24, h * 0.36);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pal.sub, w * 0.5, h * 0.26, w - 56);
        ctx.fillStyle = '#3A2820';
        ctx.font = 'bold 50px sans-serif';
        ctx.fillText(pal.title, w * 0.5, h * 0.62, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.80, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('NET 400G', w * 0.24, h * 0.84, w * 0.34);
        ctx.fillText('GRADE A', w * 0.76, h * 0.84, w * 0.34);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0 });

    const matDecalBack = makeCanvasDecal('mat_can_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 5;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('NUTRITION', 28, 48, w - 56);
        for (let i = 0; i < 4; i++) {
            const y = 66 + i * 24;
            ctx.fillStyle = '#525964';
            ctx.fillRect(28, y, w - 56, 5);
        }
        for (let b = 0; b < 14; b++) {
            const bw = b % 3 === 0 ? 7 : 3;
            ctx.fillStyle = '#1E2228';
            ctx.fillRect(32 + b * 13, 174, bw, 48);
        }
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavorSet] || PALETTES.classic_pantry;
        const hCol = rHex(applied.accentColor, p.heroLabel);
        const bCol = rHex(applied.accentColor, p.badge);
        if (matByName.mat_label_hero) matByName.mat_label_hero.color.set(hCol);
        if (matByName.mat_label_comp2) matByName.mat_label_comp2.color.set(p.comp2Label);
        if (matByName.mat_label_comp3) matByName.mat_label_comp3.color.set(p.comp3Label);
        if (matByName.mat_label_comp4) matByName.mat_label_comp4.color.set(p.comp4Label);
        if (matByName.mat_food_broth) matByName.mat_food_broth.color.set(p.broth);
        if (matByName.mat_food_chunk) matByName.mat_food_chunk.color.set(p.chunk);
        if (matByName.mat_food_herb) matByName.mat_food_herb.color.set(p.herb);
        if (matByName.mat_fresh_badge) {
            matByName.mat_fresh_badge.color.set(bCol);
            setDayEmissive(matByName.mat_fresh_badge, bCol, 0.0);
            setNightEmissive(matByName.mat_fresh_badge, bCol, 1.25);
        }
    });

    const buildCanUnit = (cfg) => {
        const {
            prefix, parent, pos, rotY, h, labelMat, isOpen, withFrontDecal, withBackDecal, withBadge
        } = cfg;
        const canGrp = makeGroup(`${prefix}_group`);
        canGrp.position.set(pos[0], pos[1], pos[2]);
        canGrp.rotation.y = rotY;
        parent.add(canGrp);

        const rC = L.rCan;
        const rM = L.rRim;
        const ribR = rC + 0.0028 * S;
        const bodyPts = [
            [0, 0.004 * S], [rC * 0.88, 0.004 * S], [rM, 0], [rM, L.rimH],
            [rC, L.rimH + 0.005 * S],
            [rC, h * 0.16], [ribR, h * 0.18], [rC, h * 0.20],
            [rC, h * 0.23], [ribR, h * 0.25], [rC, h * 0.27],
            [rC, h * 0.73], [ribR, h * 0.75], [rC, h * 0.77],
            [rC, h * 0.80], [ribR, h * 0.82], [rC, h * 0.84],
            [rC, h - L.rimH - 0.005 * S], [rM, h - L.rimH], [rM, h]
        ];
        if (isOpen) {
            bodyPts.push([rC * 0.92, h], [rC * 0.90, h - L.openDepth], [0, h - L.openDepth]);
        } else {
            bodyPts.push([rC * 0.92, h], [rC * 0.92, h - L.lidRecess], [0, h - L.lidRecess]);
        }
        const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyPts, 24));
        const bodyMesh = markNamedPart(makeMesh(`${prefix}_body`, bodyGeo, matTin));
        canGrp.add(bodyMesh);
        bodyGeo.dispose();

        const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rC * 0.91, h - 0.004 * S], [rM + 0.002 * S, h - 0.004 * S],
            [rM + 0.002 * S, h + 0.003 * S], [rC * 0.91, h + 0.003 * S]
        ], 22));
        canGrp.add(makeMesh(`${prefix}_top_rim`, topRimGeo, matLidAlum));
        topRimGeo.dispose();

        const botRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rC * 0.90, 0], [rM + 0.002 * S, 0],
            [rM + 0.002 * S, L.rimH * 0.85], [rC * 0.90, L.rimH * 0.85]
        ], 20));
        canGrp.add(makeMesh(`${prefix}_bot_rim`, botRimGeo, matLidAlum));
        botRimGeo.dispose();

        const lblY0 = h * 0.14;
        const lblY1 = h * 0.86;
        const lblGeo = makeLatheProfile([
            [rC * 0.99, lblY0], [L.rLabel, lblY0 + 0.004 * S],
            [L.rLabel, lblY1 - 0.004 * S], [rC * 0.99, lblY1]
        ], 24);
        const lblMesh = markNamedPart(makeMesh(`${prefix}_label`, lblGeo, labelMat));
        canGrp.add(lblMesh);
        lblGeo.dispose();

        const seamGeo = makeRoundedBox(0.006 * S, h * 0.70, 0.005 * S, 0.002 * S, 1, 2.2);
        const seamMesh = makeMesh(`${prefix}_back_seam`, seamGeo, matLidAlum);
        seamMesh.position.set(0.022 * S, h * 0.50, -(L.rLabel + 0.001 * S));
        canGrp.add(seamMesh);
        seamGeo.dispose();

        if (withFrontDecal) {
            mountSurfaceDecal(`${prefix}_decal_front`, lblMesh, matDecalFront, [L.rLabel * 1.42, (lblY1 - lblY0) * 0.86], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: canGrp
            });
        }
        if (withBackDecal) {
            mountSurfaceDecal(`${prefix}_decal_back`, lblMesh, matDecalBack, [L.rLabel * 0.95, (lblY1 - lblY0) * 0.76], {
                face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: canGrp
            });
        }
        if (withBadge) {
            const badgeGeo = makeLatheProfile([
                [0, -0.003 * S], [0.015 * S, -0.003 * S], [0.017 * S, 0.003 * S], [0, 0.004 * S]
            ], 12);
            const badgeMesh = makeMesh(`${prefix}_fresh_badge`, badgeGeo, matBadgeGlow);
            badgeMesh.rotation.x = Math.PI * 0.5;
            badgeMesh.position.set(0.036 * S, lblY1 - 0.016 * S, L.rLabel + 0.003 * S);
            canGrp.add(badgeMesh);
            badgeGeo.dispose();
        }

        if (!isOpen) {
            const lidY = h - L.lidRecess;
            const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, lidY + 0.002 * S], [rC * 0.28, lidY + 0.004 * S], [rC * 0.36, lidY + 0.001 * S],
                [rC * 0.58, lidY + 0.005 * S], [rC * 0.68, lidY + 0.001 * S],
                [rC * 0.88, lidY + 0.004 * S], [rC * 0.88, lidY - 0.002 * S], [0, lidY - 0.002 * S]
            ], 20));
            canGrp.add(makeMesh(`${prefix}_lid_plate`, lidGeo, matLidAlum));
            lidGeo.dispose();

            const tabPts = [
                [-0.012 * S, lidY + 0.006 * S, 0.006 * S],
                [-0.018 * S, lidY + 0.007 * S, 0.026 * S],
                [0, lidY + 0.009 * S, 0.044 * S],
                [0.018 * S, lidY + 0.007 * S, 0.026 * S],
                [0.012 * S, lidY + 0.006 * S, 0.006 * S]
            ];
            const tabRingGeo = makeTaperedTube(tabPts, 0.0042 * S, 12, 6, { closed: true });
            canGrp.add(makeMesh(`${prefix}_pulltab_ring`, tabRingGeo, matLidAlum));
            tabRingGeo.dispose();

            const rivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.008 * S, 8);
            const rivetMesh = makeMesh(`${prefix}_pulltab_rivet`, rivetGeo, matTin);
            rivetMesh.position.set(0, lidY + 0.005 * S, 0.004 * S);
            canGrp.add(rivetMesh);
            rivetGeo.dispose();

            const tongueGeo = makeRoundedBox(0.018 * S, 0.004 * S, 0.024 * S, 0.0015 * S, 1, 2.2);
            const tongueMesh = makeMesh(`${prefix}_pulltab_tongue`, tongueGeo, matLidAlum);
            tongueMesh.position.set(0, lidY + 0.005 * S, -0.004 * S);
            canGrp.add(tongueMesh);
            tongueGeo.dispose();
        } else {
            const brothY = h - 0.028 * S;
            const brothGeo = makeLatheProfile([
                [0, h - L.openDepth + 0.004 * S], [rC * 0.88, h - L.openDepth + 0.004 * S],
                [rC * 0.88, brothY], [0, brothY + 0.004 * S]
            ], 20);
            canGrp.add(markNamedPart(makeMesh(`${prefix}_food_broth`, brothGeo, matBroth)));
            brothGeo.dispose();

            const chunkOffsets = [
                [0.024, 0.006, 0.022, 1.05],
                [-0.030, 0.008, 0.016, 0.92],
                [0.006, 0.009, -0.026, 0.98],
                [-0.022, 0.005, -0.024, 0.84],
                [0.036, 0.004, -0.008, 0.88],
                [0.002, 0.010, 0.004, 1.00]
            ];
            for (const [idx, [cx, cy, cz, cs]] of chunkOffsets.entries()) {
                const cGeo = makeSmoothBlob(0.019 * S * cs, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 31 + idx * 7 });
                const cMesh = makeMesh(`${prefix}_food_chunk_${idx + 1}`, cGeo, matChunk);
                cMesh.position.set(cx * S, brothY + cy * S, cz * S);
                cMesh.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
                canGrp.add(cMesh);
                cGeo.dispose();
            }

            const herbGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.4, scaleY: 0.35, scaleZ: 0.85, seed: 91 });
            const herbMesh = makeMesh(`${prefix}_herb_garnish`, herbGeo, matHerb);
            herbMesh.position.set(-0.008 * S, brothY + 0.016 * S, 0.012 * S);
            herbMesh.rotation.set(0.12, 0.65, -0.08);
            canGrp.add(herbMesh);
            herbGeo.dispose();

            const lidPivot = mountPivotAtLocal('lid_pivot', canGrp, [0, h - 0.003 * S, -rC * 0.90], {
                role: 'hinged_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
            });
            const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-1.28, 0, 0] });
            const openLidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.003 * S], [rC * 0.87, -0.003 * S], [rC * 0.87, 0.003 * S],
                [rC * 0.60, 0.005 * S], [rC * 0.34, 0.002 * S], [0, 0.004 * S]
            ], 20));
            const openLidMesh = markNamedPart(makeMesh(`${prefix}_open_lid`, openLidGeo, matLidAlum));
            openLidMesh.position.set(0, 0, rC * 0.90);
            lidOff.add(openLidMesh);
            openLidGeo.dispose();

            const lidTabPts = [
                [-0.011 * S, 0.006 * S, rC * 1.15],
                [-0.016 * S, 0.007 * S, rC * 1.38],
                [0, 0.008 * S, rC * 1.54],
                [0.016 * S, 0.007 * S, rC * 1.38],
                [0.011 * S, 0.006 * S, rC * 1.15]
            ];
            const lidTabGeo = makeTaperedTube(lidTabPts, 0.004 * S, 10, 6, { closed: true });
            lidOff.add(makeMesh(`${prefix}_open_pulltab`, lidTabGeo, matTin));
            lidTabGeo.dispose();

            const spoonGrp = makeGroup(`${prefix}_spoon_group`);
            spoonGrp.position.set(0.018 * S, brothY + 0.006 * S, 0.010 * S);
            spoonGrp.rotation.set(0.22, 0.35, -0.62);
            canGrp.add(spoonGrp);

            const spoonBowlGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.85, scaleY: 0.36, scaleZ: 1.35, seed: 12 });
            const spoonBowl = makeMesh(`${prefix}_spoon_bowl`, spoonBowlGeo, matLidAlum);
            spoonBowl.position.set(0, -0.012 * S, 0);
            spoonGrp.add(spoonBowl);
            spoonBowlGeo.dispose();

            const spoonShaftGeo = makeTaperedTube([
                [0, -0.004 * S, 0], [0, 0.065 * S, 0.004 * S], [0, 0.138 * S, 0.008 * S]
            ], [0.0055 * S, 0.0065 * S, 0.010 * S], 10, 8, { profile: 'strap' });
            spoonGrp.add(markNamedPart(makeMesh(`${prefix}_spoon_handle`, spoonShaftGeo, matWood)));
            spoonShaftGeo.dispose();
        }
    };

    const isMulti = stackLayout === 'cluster_3' || stackLayout === 'pyramid_4';
    const heroPos = isMulti ? [0.062 * S, 0, 0.095 * S] : [0, 0, 0];

    buildCanUnit({
        prefix: 'can_hero', parent: animGroup, pos: heroPos, rotY: 0,
        h: L.canH, labelMat: matLabelHero, isOpen: hasOpenLid,
        withFrontDecal: true, withBackDecal: true, withBadge: true
    });

    if (isMulti) {
        buildCanUnit({
            prefix: 'can_comp_l', parent: animGroup, pos: [-0.145 * S, 0, 0.015 * S], rotY: 0.48,
            h: L.can2H, labelMat: matLabelComp2, isOpen: false,
            withFrontDecal: true, withBackDecal: false, withBadge: false
        });
        buildCanUnit({
            prefix: 'can_comp_r', parent: animGroup, pos: [0.062 * S, 0, -0.125 * S], rotY: -0.58,
            h: L.can3H, labelMat: matLabelComp3, isOpen: false,
            withFrontDecal: false, withBackDecal: true, withBadge: false
        });
    }

    if (stackLayout === 'pyramid_4') {
        buildCanUnit({
            prefix: 'can_stack_top', parent: animGroup, pos: [-0.145 * S, L.can2H - 0.006 * S, 0.015 * S], rotY: -0.24,
            h: L.can4H, labelMat: matLabelComp4, isOpen: false,
            withFrontDecal: true, withBackDecal: false, withBadge: false
        });
    }

    const openerGrp = makeGroup('can_opener_group');
    if (isMulti) {
        openerGrp.position.set(-0.105 * S, 0, 0.185 * S);
        openerGrp.rotation.y = 0.62;
    } else {
        openerGrp.position.set(L.rCan + 0.052 * S, 0, 0.045 * S);
        openerGrp.rotation.y = -0.38;
    }
    animGroup.add(openerGrp);

    const opBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, L.openerLen, 0.005 * S, 2, 2.3));
    const opBase = markNamedPart(makeMesh('can_opener_body', opBaseGeo, matDarkSteel));
    opBase.position.set(0, 0.007 * S, 0);
    openerGrp.add(opBase);
    opBaseGeo.dispose();

    const opWheelGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.006 * S, 10);
    const opWheel = makeMesh('can_opener_wheel', opWheelGeo, matLidAlum);
    opWheel.position.set(0, 0.016 * S, L.openerLen * 0.34);
    openerGrp.add(opWheel);
    opWheelGeo.dispose();

    const opKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.2));
    const opKey = makeMesh('can_opener_wing_key', opKeyGeo, matTin);
    opKey.position.set(0, 0.022 * S, L.openerLen * 0.34);
    openerGrp.add(opKey);
    opKeyGeo.dispose();

    const opGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, L.openerLen * 0.48, 0.006 * S, 2, 2.4));
    const opGrip = makeMesh('can_opener_grip', opGripGeo, matWood);
    opGrip.position.set(0, 0.008 * S, -L.openerLen * 0.24);
    openerGrp.add(opGrip);
    opGripGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.canH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_food_cans_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}