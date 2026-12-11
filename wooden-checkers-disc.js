// Asset: wooden_checkers_disc | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Turned heirloom wooden checkers piece with fluted grip reeds, marquetry inlay, circular crest decal, and optional crowned king stack.
export const meta = {
    id: 'wooden_checkers_disc',
    name: 'Wooden Checkers Disc',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece', 'stackable_token'],
    sceneTags: ['checkers', 'draughts', 'boardgame', 'wooden', 'token', 'pickup', 'tabletop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'walnut', options: ['walnut', 'maple', 'crimson_lacquer', 'ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        isCrowned: { type: 'boolean', group: 'structure', default: false },
        hasBrassRim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Classic Disc', values: { woodFinish: 'walnut', accentColor: '', discHeight: 1.0, isCrowned: false, hasBrassRim: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Maple Pawn', values: { woodFinish: 'maple', accentColor: '', discHeight: 0.75, isCrowned: false, hasBrassRim: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand King Stack', values: { woodFinish: 'crimson_lacquer', accentColor: '', discHeight: 1.25, isCrowned: true, hasBrassRim: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Gilded Night King', values: { woodFinish: 'ebony', accentColor: '#FF9E2C', discHeight: 1.05, isCrowned: true, hasBrassRim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Heirloom King', values: { woodFinish: 'maple', accentColor: '#D4A24C', discHeight: 1.15, isCrowned: true, hasBrassRim: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wooden_chess_king', 'checkers_game_board', 'dice_cup_leather', 'domino_tile_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['walnut', 'maple', 'crimson_lacquer', 'ebony'], 'walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discHeight = clamp(options.discHeight, 0.75, 1.35, 1.0);
    const isCrowned = options.isCrowned !== undefined ? Boolean(options.isCrowned) : false;
    const hasBrassRim = options.hasBrassRim !== undefined ? Boolean(options.hasBrassRim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ woodFinish, accentColor, discHeight, isCrowned, hasBrassRim, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        walnut: { wood: '#8B5A32', inlay: '#D8B282', felt: '#2E6F40', brass: '#D4A24C', glow: '#FF9E2C' },
        maple: { wood: '#D9B382', inlay: '#6E4726', felt: '#8F2D3A', brass: '#C89B45', glow: '#FFAE42' },
        crimson_lacquer: { wood: '#A8323E', inlay: '#F2D3A0', felt: '#264E3B', brass: '#E2B454', glow: '#FF5A6E' },
        ebony: { wood: '#3A3538', inlay: '#C7A97B', felt: '#2E5B4C', brass: '#D9A74A', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.084 * S * discHeight;
    const feltH = 0.010 * S;
    const L = strictLayout({
        S,
        rDisc: 0.195 * S,
        rFelt: 0.172 * S,
        feltH,
        tierH,
        rInlayOuter: 0.156 * S,
        rInlayInner: 0.132 * S,
        rMedallion: 0.104 * S,
        rCrown: 0.118 * S,
        crownH: 0.068 * S,
        reedCount: 12,
        topStackY: isCrowned ? (feltH + tierH * 2.0 + 0.004 * S) : (feltH + tierH)
    });

    const matWood = makeMat('mat_checker_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matInlay = makeMat('mat_checker_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.56, metalness: 0.04, microKind: 'wood'
    });
    const matFelt = makeMat('mat_checker_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_checker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matGlow = makeMat('mat_checker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_checker_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        const bgGrad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        bgGrad.addColorStop(0, 'rgba(255, 240, 210, 0.20)');
        bgGrad.addColorStop(0.75, 'rgba(90, 52, 24, 0.18)');
        bgGrad.addColorStop(1, 'rgba(40, 22, 10, 0.42)');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(245, 225, 178, 0.72)';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F2CE7E';
        ctx.beginPath();
        const spikes = 8;
        for (let i = 0; i < spikes * 2; i++) {
            const ang = (i * Math.PI) / spikes - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.56 : r * 0.26;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#6E4726';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFF0C4';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        width: 512, height: 512, clipCircle: true, transparent: true, alphaTest: 0.12,
        roughness: 0.42, metalness: 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_checker_wood) matByName.mat_checker_wood.color.set(p.wood);
        if (matByName.mat_checker_inlay) matByName.mat_checker_inlay.color.set(p.inlay);
        if (matByName.mat_checker_felt) matByName.mat_checker_felt.color.set(p.felt);
        if (matByName.mat_checker_brass) matByName.mat_checker_brass.color.set(p.brass);
        if (matByName.mat_checker_glow) {
            matByName.mat_checker_glow.color.set(g);
            setDayEmissive(matByName.mat_checker_glow, g, 0.18);
            setNightEmissive(matByName.mat_checker_glow, g, 1.35);
        }
    });

    const buildDiscTier = (prefix, parent, baseY, isTopTier) => {
        const tierGroup = makeGroup(`${prefix}_group`);
        tierGroup.position.set(0, baseY, 0);
        parent.add(tierGroup);

        const feltGeo = makeLatheProfile([
            [0, 0],
            [L.rFelt, 0],
            [L.rFelt * 1.02, L.feltH * 0.65],
            [L.rFelt * 0.94, L.feltH + 0.008 * S],
            [0, L.feltH + 0.008 * S]
        ], 28);
        tierGroup.add(markNamedPart(makeMesh(`${prefix}_felt`, feltGeo, matFelt)));
        feltGeo.dispose();

        const y0 = L.feltH;
        const yTop = y0 + L.tierH;
        const dishY = yTop - 0.014 * S;
        const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, y0],
            [L.rDisc * 0.88, y0],
            [L.rDisc * 0.98, y0 + L.tierH * 0.14],
            [L.rDisc, y0 + L.tierH * 0.34],
            [L.rDisc * 0.985, y0 + L.tierH * 0.50],
            [L.rDisc, y0 + L.tierH * 0.68],
            [L.rDisc * 0.97, y0 + L.tierH * 0.88],
            [L.rDisc * 0.89, yTop],
            [L.rInlayOuter + 0.008 * S, yTop],
            [L.rInlayOuter, dishY + 0.004 * S],
            [L.rInlayInner, dishY + 0.004 * S],
            [L.rMedallion + 0.008 * S, dishY + 0.008 * S],
            [L.rMedallion, dishY],
            [0, dishY]
        ], 32));
        const bodyMesh = markNamedPart(makeMesh(`${prefix}_body`, bodyGeo, matWood));
        tierGroup.add(bodyMesh);
        bodyGeo.dispose();

        const reedGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.018 * S, L.tierH * 0.54, 0.022 * S, 0.005 * S, 2, 2.35)
        );
        for (let i = 0; i < L.reedCount; i++) {
            const ang = (i / L.reedCount) * Math.PI * 2;
            const rPos = L.rDisc - 0.003 * S;
            const reed = makeMesh(`${prefix}_reed_${i + 1}`, reedGeo, matWood);
            reed.position.set(Math.cos(ang) * rPos, y0 + L.tierH * 0.50, Math.sin(ang) * rPos);
            reed.rotation.y = -ang + Math.PI * 0.5;
            tierGroup.add(reed);
        }
        reedGeo.dispose();

        if (hasBrassRim) {
            const brassBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [L.rDisc * 0.85, y0 + 0.002 * S],
                [L.rDisc * 1.015, y0 + 0.004 * S],
                [L.rDisc * 1.025, y0 + L.tierH * 0.16],
                [L.rDisc * 0.985, y0 + L.tierH * 0.22],
                [L.rDisc * 0.85, y0 + L.tierH * 0.12],
                [L.rDisc * 0.85, y0 + 0.002 * S]
            ], 32));
            tierGroup.add(markNamedPart(makeMesh(`${prefix}_brass_collar`, brassBaseGeo, matBrass)));
            brassBaseGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
            for (let i = 0; i < 8; i++) {
                const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
                const rStud = L.rDisc * 0.915;
                const stud = makeMesh(`${prefix}_brass_rivet_${i + 1}`, rivetGeo, matBrass);
                stud.position.set(Math.cos(ang) * rStud, yTop - 0.001 * S, Math.sin(ang) * rStud);
                tierGroup.add(stud);
            }
            rivetGeo.dispose();
        }

        let medallionMesh = null;
        if (isTopTier) {
            const inlayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [L.rInlayInner + 0.002 * S, dishY + 0.002 * S],
                [L.rInlayOuter - 0.002 * S, dishY + 0.002 * S],
                [L.rInlayOuter - 0.004 * S, dishY + 0.011 * S],
                [L.rInlayInner + 0.004 * S, dishY + 0.011 * S],
                [L.rInlayInner + 0.002 * S, dishY + 0.002 * S]
            ], 28));
            tierGroup.add(markNamedPart(makeMesh(`${prefix}_inlay_ring`, inlayGeo, hasBrassRim ? matBrass : matInlay)));
            inlayGeo.dispose();

            const pipGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
            for (let i = 0; i < 4; i++) {
                const ang = (i * Math.PI) * 0.5;
                const rPip = (L.rInlayInner + L.rInlayOuter) * 0.5;
                const pip = makeMesh(`${prefix}_inlay_pip_${i + 1}`, pipGeo, matInlay);
                pip.position.set(Math.cos(ang) * rPip, dishY + 0.011 * S, Math.sin(ang) * rPip);
                pip.scale.set(1.0, 0.55, 1.0);
                tierGroup.add(pip);
            }
            pipGeo.dispose();

            const medTopY = dishY + 0.009 * S;
            const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, dishY - 0.004 * S],
                [L.rMedallion - 0.004 * S, dishY - 0.004 * S],
                [L.rMedallion - 0.004 * S, medTopY - 0.003 * S],
                [L.rMedallion - 0.008 * S, medTopY],
                [0, medTopY]
            ], 26));
            medallionMesh = markNamedPart(makeMesh(`${prefix}_center_medallion`, medGeo, matInlay));
            tierGroup.add(medallionMesh);
            medGeo.dispose();

            const decalDia = (L.rMedallion - 0.008 * S) * 1.76;
            mountSurfaceDecal(`${prefix}_top_emblem_decal`, medallionMesh, matEmblemDecal, [decalDia, decalDia], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tierGroup
            });
        }

        return { tierGroup, yTop, dishY, medallionMesh };
    };

    const bottomTier = buildDiscTier('checker_base', animGroup, 0, !isCrowned);

    let topSurfaceY = bottomTier.yTop;
    let topDishY = bottomTier.dishY;
    let activeTopGroup = bottomTier.tierGroup;

    if (isCrowned) {
        const upperBaseY = bottomTier.yTop - 0.004 * S;
        const upperTier = buildDiscTier('checker_king', animGroup, upperBaseY, true);
        upperTier.tierGroup.rotation.y = (rand() - 0.5) * 0.22;
        upperTier.tierGroup.position.x = (rand() - 0.5) * 0.008 * S;
        upperTier.tierGroup.position.z = (rand() - 0.5) * 0.008 * S;
        topSurfaceY = upperBaseY + upperTier.yTop;
        topDishY = upperBaseY + upperTier.dishY;
        activeTopGroup = upperTier.tierGroup;
    }

    const corePivot = mountPivotAtLocal('core_pivot', activeTopGroup, [0, (isCrowned ? bottomTier.dishY : bottomTier.dishY) + 0.010 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    if (isCrowned) {
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCrown - 0.012 * S, -0.004 * S],
            [L.rCrown + 0.010 * S, -0.004 * S],
            [L.rCrown + 0.014 * S, 0.024 * S],
            [L.rCrown - 0.008 * S, 0.024 * S],
            [L.rCrown - 0.012 * S, -0.004 * S]
        ], 28));
        corePivot.add(markNamedPart(makeMesh('checker_crown_band', crownBandGeo, hasBrassRim ? matBrass : matInlay)));
        crownBandGeo.dispose();

        const prongCount = 6;
        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        for (let i = 0; i < prongCount; i++) {
            const ang = (i / prongCount) * Math.PI * 2;
            const c = Math.cos(ang), s = Math.sin(ang);
            const r0 = L.rCrown + 0.002 * S;
            const r1 = L.rCrown + 0.018 * S;
            const prongGeo = makeTaperedTube([
                [c * r0, 0.016 * S, s * r0],
                [c * ((r0 + r1) * 0.5), L.crownH * 0.58, s * ((r0 + r1) * 0.5)],
                [c * r1, L.crownH, s * r1]
            ], [0.013 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'd_trim' });
            corePivot.add(makeMesh(`checker_crown_prong_${i + 1}`, prongGeo, hasBrassRim ? matBrass : matInlay));
            prongGeo.dispose();

            const orb = makeMesh(`checker_crown_gem_${i + 1}`, orbGeo, matGlow);
            orb.position.set(c * r1, L.crownH + 0.008 * S, s * r1);
            corePivot.add(orb);
        }
        orbGeo.dispose();
    } else {
        const accentRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rMedallion - 0.002 * S, 0.001 * S],
            [L.rMedallion + 0.007 * S, 0.001 * S],
            [L.rMedallion + 0.007 * S, 0.008 * S],
            [L.rMedallion - 0.002 * S, 0.008 * S],
            [L.rMedallion - 0.002 * S, 0.001 * S]
        ], 26));
        corePivot.add(markNamedPart(makeMesh('checker_luminous_bezel', accentRingGeo, matGlow)));
        accentRingGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, topSurfaceY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('top_stack', animGroup, [0, isCrowned ? topDishY + L.crownH + 0.02 * S : topSurfaceY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_checker_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}