// Asset: waterskin_leather_flask | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'waterskin_leather_flask',
    name: 'Waterskin Leather Flask',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'hydration_flask'],
    sceneTags: ['waterskin', 'leather', 'flask', 'canteen', 'ranger', 'survival', 'consumable', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saddle_brown', options: ['saddle_brown', 'ranger_olive', 'desert_ochre', 'midnight_hide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.18, step: 0.05 },
        hasCarryStrap: { type: 'boolean', group: 'structure', default: true },
        hasCharmTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Saddle Leather Waterskin', values: { colorway: 'saddle_brown', accentColor: '', fillPlumpness: 1.0, hasCarryStrap: true, hasCharmTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trail Canteen', values: { colorway: 'desert_ochre', accentColor: '', fillPlumpness: 0.78, hasCarryStrap: false, hasCharmTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Full Ranger Expedition Flask', values: { colorway: 'ranger_olive', accentColor: '', fillPlumpness: 1.18, hasCarryStrap: true, hasCharmTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Dew-Rune Night Flask', values: { colorway: 'midnight_hide', accentColor: '#00E5FF', fillPlumpness: 1.05, hasCarryStrap: true, hasCharmTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Belt-Clipped Scout Skin', values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', fillPlumpness: 0.90, hasCarryStrap: false, hasCharmTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ranger_belt_pouch', 'camp_fire_kettle', 'herbal_healing_salve', 'traveler_compass_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saddle_brown', 'ranger_olive', 'desert_ochre', 'midnight_hide'], 'saddle_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillPlumpness = clamp(options.fillPlumpness, 0.78, 1.18, 1.0);
    const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
    const hasCharmTag = options.hasCharmTag !== undefined ? Boolean(options.hasCharmTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillPlumpness, hasCarryStrap, hasCharmTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'ranger_assassin', rarity: 'rare'
    });

    const PALETTES = {
        saddle_brown: { leather: '#8C532E', trim: '#54311B', cord: '#D8C39E', cork: '#A8794B', brass: '#D4A24C', charm: '#00E5FF' },
        ranger_olive: { leather: '#4D6140', trim: '#34422C', cord: '#D9CBA8', cork: '#9C6B3F', brass: '#CFA052', charm: '#4CE0A8' },
        desert_ochre: { leather: '#B57B45', trim: '#704724', cord: '#E5D3B0', cork: '#9C6B3F', brass: '#D9A74A', charm: '#FF9E2C' },
        midnight_hide: { leather: '#3B4252', trim: '#252A36', cord: '#AEB6C4', cork: '#7D5839', brass: '#B8C4D0', charm: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.saddle_brown;
    const charmHex = resolveHex(accentColor, pal.charm);

    const rBellyX = 0.162 * S;
    const rBellyZ = 0.094 * S * fillPlumpness;
    const bodyH = 0.295 * S;
    const neckH = 0.072 * S;
    const L = strictLayout({
        S, rBellyX, rBellyZ, zScale: rBellyZ / rBellyX,
        bodyH, neckH, spoutTopY: bodyH + neckH,
        rNeck: 0.036 * S, rBase: 0.088 * S,
        rMedallion: 0.056 * S, beltY: bodyH * 0.24,
        medallionY: bodyH * 0.52, dRingY: bodyH * 0.72
    });

    const matLeather = makeMat('mat_waterskin_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03,
        microKind: 'leather', aoMode: 'warm', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_waterskin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm', weathering: 'subtle'
    });
    const matCord = makeMat('mat_waterskin_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.88, metalness: 0.0,
        microKind: 'woven_basket', aoMode: 'warm'
    });
    const matCork = makeMat('mat_waterskin_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.84, metalness: 0.0,
        microKind: 'cork', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_waterskin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCharm = makeMat('mat_waterskin_charm', 'emissive_core', {
        color: charmHex, roughness: 0.14, metalness: 0.10,
        emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: charmHex, dayEmissiveIntensity: 0.25,
        nightEmissive: charmHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_waterskin_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#6B3E22';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D8B376';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([w * 0.035, w * 0.028]);
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#E8CA8C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.46);
        ctx.bezierCurveTo(cx + rad * 0.34, cy - rad * 0.04, cx + rad * 0.32, cy + rad * 0.36, cx, cy + rad * 0.42);
        ctx.bezierCurveTo(cx - rad * 0.32, cy + rad * 0.36, cx - rad * 0.34, cy - rad * 0.04, cx, cy - rad * 0.46);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#6B3E22';
        ctx.beginPath();
        ctx.arc(cx - rad * 0.08, cy + rad * 0.10, rad * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saddle_brown;
        const cHex = rHex(applied.accentColor, p.charm);
        if (matByName.mat_waterskin_leather) matByName.mat_waterskin_leather.color.set(p.leather);
        if (matByName.mat_waterskin_trim) matByName.mat_waterskin_trim.color.set(p.trim);
        if (matByName.mat_waterskin_cord) matByName.mat_waterskin_cord.color.set(p.cord);
        if (matByName.mat_waterskin_cork) matByName.mat_waterskin_cork.color.set(p.cork);
        if (matByName.mat_waterskin_brass) matByName.mat_waterskin_brass.color.set(p.brass);
        if (matByName.mat_waterskin_charm) {
            matByName.mat_waterskin_charm.color.set(cHex);
            setDayEmissive(matByName.mat_waterskin_charm, cHex, 0.25);
            setNightEmissive(matByName.mat_waterskin_charm, cHex, 1.35);
        }
    });

    const profileNodes = [
        [L.rBase, 0.008 * S],
        [L.rBellyX * 0.84, L.bodyH * 0.14],
        [L.rBellyX, L.bodyH * 0.38],
        [L.rBellyX * 0.91, L.bodyH * 0.62],
        [L.rBellyX * 0.60, L.bodyH * 0.82],
        [L.rNeck * 1.28, L.bodyH * 0.94],
        [L.rNeck * 1.06, L.bodyH]
    ];

    const evalOuterX = (y) => {
        if (y <= profileNodes[0][1]) return profileNodes[0][0];
        const last = profileNodes[profileNodes.length - 1];
        if (y >= last[1]) return last[0];
        for (let i = 0; i < profileNodes.length - 1; i++) {
            const [r0, y0] = profileNodes[i];
            const [r1, y1] = profileNodes[i + 1];
            if (y >= y0 && y <= y1) {
                const t = (y - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck;
    };
    const evalOuterZ = (y) => evalOuterX(y) * L.zScale;

    const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 0.96, 0],
        [L.rBase * 1.06, 0.012 * S],
        [evalOuterX(0.052 * S) + 0.006 * S, 0.052 * S],
        [evalOuterX(0.052 * S) - 0.004 * S, 0.056 * S],
        [0, 0.014 * S]
    ], 20, [1, 1, L.zScale]));
    animGroup.add(markNamedPart(makeMesh('waterskin_base_cup', baseCupGeo, matTrim)));
    baseCupGeo.dispose();

    const bodyGeo = makeLatheProfile([
        [0, 0.008 * S],
        ...profileNodes,
        [0, L.bodyH]
    ], 22, [1, 1, L.zScale]);
    animGroup.add(markNamedPart(makeMesh('waterskin_leather_body', bodyGeo, matLeather)));
    bodyGeo.dispose();

    const stitchGeo = makeRoundedBox(0.011 * S, 0.006 * S, 0.020 * S, 0.002 * S, 1, 2.2);
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const seamPts = [];
        for (let k = 0; k <= 10; k++) {
            const y = 0.045 * S + (k / 10) * (L.bodyH * 0.92 - 0.045 * S);
            seamPts.push([sgn * (evalOuterX(y) + 0.004 * S), y, 0]);
        }
        const seamGeo = makeTaperedTube(seamPts, 0.0075 * S, 14, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        animGroup.add(makeMesh(`waterskin_seam_${sideTag}`, seamGeo, matTrim));
        seamGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const y = L.bodyH * (0.20 + i * 0.18);
            const st = makeMesh(`waterskin_stitch_${sideTag}_${i + 1}`, stitchGeo, matCord);
            st.position.set(sgn * (evalOuterX(y) + 0.006 * S), y, 0);
            st.rotation.z = sgn * 0.22;
            animGroup.add(st);
        }
    }
    stitchGeo.dispose();

    const spoutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH - 0.016 * S],
        [L.rNeck * 1.12, L.bodyH - 0.016 * S],
        [L.rNeck * 1.02, L.bodyH + L.neckH * 0.35],
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.72],
        [L.rNeck * 1.24, L.spoutTopY - 0.008 * S],
        [L.rNeck * 1.24, L.spoutTopY],
        [L.rNeck * 0.80, L.spoutTopY],
        [L.rNeck * 0.80, L.bodyH + L.neckH * 0.25],
        [0, L.bodyH + L.neckH * 0.25]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('waterskin_wood_spout', spoutGeo, matCork)));
    spoutGeo.dispose();

    const cordPts = [];
    const cordTurns = 3;
    const cordSamples = 36;
    for (let i = 0; i <= cordSamples; i++) {
        const t = i / cordSamples;
        const ang = t * Math.PI * 2 * cordTurns;
        const y = L.bodyH + 0.006 * S + t * 0.026 * S;
        const r = L.rNeck * 1.08 + 0.004 * S;
        cordPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0048 * S, 36, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('waterskin_cord_wrap', cordGeo, matCord)));
    cordGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.034 * S],
        [L.rNeck * 1.22, L.bodyH + 0.036 * S],
        [L.rNeck * 1.22, L.bodyH + 0.054 * S],
        [L.rNeck * 0.98, L.bodyH + 0.056 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('waterskin_brass_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`waterskin_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.20, L.bodyH + 0.045 * S, Math.sin(a) * L.rNeck * 1.20);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.spoutTopY - 0.026 * S],
        [L.rNeck * 0.76, L.spoutTopY - 0.026 * S],
        [L.rNeck * 0.98, L.spoutTopY + 0.042 * S],
        [L.rNeck * 0.84, L.spoutTopY + 0.048 * S],
        [0, L.spoutTopY + 0.048 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('waterskin_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.spoutTopY + 0.044 * S],
        [L.rNeck * 0.78, L.spoutTopY + 0.044 * S],
        [L.rNeck * 0.62, L.spoutTopY + 0.058 * S],
        [0, L.spoutTopY + 0.058 * S]
    ], 12));
    animGroup.add(makeMesh('waterskin_cork_cap', corkCapGeo, matBrass));
    corkCapGeo.dispose();

    const keeperGeo = makeTaperedTube([
        [-L.rNeck * 0.68, L.spoutTopY + 0.050 * S, 0],
        [-L.rNeck * 1.38, L.spoutTopY + 0.036 * S, -0.012 * S],
        [-L.rNeck * 1.48, L.bodyH + 0.050 * S, -0.014 * S],
        [-L.rNeck * 1.12, L.bodyH + 0.044 * S, 0]
    ], 0.0042 * S, 12, 6, { profile: 'strap' });
    animGroup.add(makeMesh('waterskin_keeper_thong', keeperGeo, matTrim));
    keeperGeo.dispose();

    const medDepth = 0.016 * S;
    const medZ = evalOuterZ(L.medallionY) - 0.005 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, medDepth * 0.75],
        [L.rMedallion * 0.90, medDepth], [0, medDepth]
    ], 18));
    medGeo.rotateX(Math.PI * 0.5);
    const frontMedallion = makeMesh('waterskin_front_medallion', medGeo, matTrim);
    frontMedallion.position.set(0, L.medallionY, medZ);
    animGroup.add(markNamedPart(frontMedallion));
    medGeo.dispose();

    mountSurfaceDecal('waterskin_crest_decal', frontMedallion, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const backZ = -(evalOuterZ(L.medallionY) - 0.004 * S);
    const backPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.115 * S, 0.014 * S, 0.006 * S, 2, 2.4));
    const backPatch = makeMesh('waterskin_back_patch', backPatchGeo, matTrim);
    backPatch.position.set(0, L.medallionY, backZ - 0.004 * S);
    animGroup.add(markNamedPart(backPatch));
    backPatchGeo.dispose();

    const beltLoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    const beltLoop = makeMesh('waterskin_back_belt_loop', beltLoopGeo, matLeather);
    beltLoop.position.set(0, L.medallionY, backZ - 0.016 * S);
    animGroup.add(beltLoop);
    beltLoopGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [ri, ry] of [[1, L.medallionY + 0.034 * S], [2, L.medallionY - 0.034 * S]]) {
        const riv = makeMesh(`waterskin_back_rivet_${ri}`, rivetGeo, matBrass);
        riv.position.set(0, ry, backZ - 0.026 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    if (hasCarryStrap) {
        const beltPts = [];
        const beltRx = evalOuterX(L.beltY) + 0.008 * S;
        const beltRz = evalOuterZ(L.beltY) + 0.008 * S;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            beltPts.push([Math.cos(a) * beltRx, L.beltY, Math.sin(a) * beltRz]);
        }
        const beltGeo = makeTaperedTube(beltPts, 0.011 * S, 28, 6, { profile: 'strap', closed: true, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('waterskin_belly_belt', beltGeo, matTrim)));
        beltGeo.dispose();

        const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.038 * S, 0.012 * S, 0.004 * S, 1, 2.3));
        const buckle = makeMesh('waterskin_belt_buckle', buckleFrameGeo, matBrass);
        const bAng = 0.35;
        buckle.position.set(Math.sin(bAng) * (beltRx + 0.003 * S), L.beltY, Math.cos(bAng) * (beltRz + 0.005 * S));
        buckle.rotation.y = bAng;
        animGroup.add(buckle);
        buckleFrameGeo.dispose();

        const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 14);
        const tabGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.3);
        const dRingX = evalOuterX(L.dRingY) + 0.010 * S;
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const tab = makeMesh(`waterskin_strap_tab_${sideTag}`, tabGeo, matTrim);
            tab.position.set(sgn * (evalOuterX(L.dRingY) + 0.002 * S), L.dRingY, 0);
            tab.rotation.z = -sgn * 0.35;
            animGroup.add(tab);

            const ring = makeMesh(`waterskin_dring_${sideTag}`, dRingGeo, matBrass);
            ring.position.set(sgn * (dRingX + 0.008 * S), L.dRingY + 0.008 * S, 0);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);
        }
        dRingGeo.dispose();
        tabGeo.dispose();

        const slingPts = [
            [dRingX + 0.008 * S, L.dRingY + 0.010 * S, 0],
            [dRingX + 0.048 * S, L.bodyH * 0.90, -0.025 * S],
            [L.rBellyX * 0.62, L.spoutTopY + 0.055 * S, -0.072 * S],
            [0, L.spoutTopY + 0.078 * S, -0.088 * S],
            [-L.rBellyX * 0.62, L.spoutTopY + 0.055 * S, -0.072 * S],
            [-(dRingX + 0.048 * S), L.bodyH * 0.90, -0.025 * S],
            [-(dRingX + 0.008 * S), L.dRingY + 0.010 * S, 0]
        ];
        const slingGeo = makeTaperedTube(slingPts, 0.0095 * S, 24, 6, { profile: 'strap', normalHint: [0, 0, -1] });
        animGroup.add(markNamedPart(makeMesh('waterskin_carry_sling', slingGeo, matTrim)));
        slingGeo.dispose();
    }

    if (hasCharmTag) {
        const tagAz = 0.62;
        const maxBodyR = Math.max(L.rBellyX * Math.sin(tagAz), L.rBellyZ * Math.cos(tagAz));
        const tagTopY = L.bodyH + 0.036 * S;
        const tagMidY = L.bodyH * 0.72;
        const tagDropR = Math.max(
            Math.hypot(Math.sin(tagAz) * evalOuterX(tagMidY), Math.cos(tagAz) * evalOuterZ(tagMidY)),
            maxBodyR * 0.92
        ) + 0.018 * S;

        const tagX = Math.sin(tagAz) * tagDropR;
        const tagZ = Math.cos(tagAz) * tagDropR;

        const charmCordGeo = makeTaperedTube([
            [Math.sin(tagAz) * (L.rNeck * 1.15), tagTopY, Math.cos(tagAz) * (L.rNeck * 1.15)],
            [tagX * 0.88, L.bodyH * 0.94, tagZ * 0.88],
            [tagX, tagMidY + 0.024 * S, tagZ]
        ], 0.0032 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('waterskin_charm_cord', charmCordGeo, matCord));
        charmCordGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.050 * S, 0.008 * S, 0.003 * S, 1, 2.3));
        const tagMesh = makeMesh('waterskin_trail_tag', tagGeo, matCork);
        tagMesh.position.set(tagX, tagMidY, tagZ);
        tagMesh.rotation.set(0.08, tagAz, 0.10);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [tagX * 0.96, tagMidY - 0.036 * S, tagZ * 1.04], {
            role: 'energy_core', axes: ['y'], limitsDeg: { y: [-360, 360] }
        });
        const beadGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        const beadMesh = makeMesh('waterskin_dew_crystal', beadGeo, matCharm, false);
        beadMesh.scale.set(0.85, 1.25, 0.85);
        corePivot.add(markNamedPart(beadMesh));
        beadGeo.dispose();

        const beadCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.014 * S], [0.011 * S, 0.014 * S], [0.007 * S, 0.024 * S], [0, 0.024 * S]
        ], 8));
        corePivot.add(makeMesh('waterskin_dew_cap', beadCapGeo, matBrass));
        beadCapGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_waterskin_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}