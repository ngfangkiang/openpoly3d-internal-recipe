// Asset: ceramic_sweet_potato_ocarina | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted 12-hole transverse ceramic sweet potato ocarina with gilded mouthpiece ferrule, ergonomic finger/thumb bores, carved walnut display cradle, and hybrid-skinned silk tassel.
export const meta = {
    id: 'ceramic_sweet_potato_ocarina',
    name: 'Ceramic Sweet Potato Ocarina',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument'],
    sceneTags: ['ocarina', 'ceramic', 'instrument', 'music', 'relic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'cobalt_celadon', options: ['cobalt_celadon', 'terracotta_kiln', 'jade_porcelain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasNeckTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Kiln Ocarina', values: { glazeStyle: 'cobalt_celadon', accentColor: '', bodyPlumpness: 1.0, hasDisplayStand: true, hasNeckTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Terracotta', values: { glazeStyle: 'terracotta_kiln', accentColor: '', bodyPlumpness: 0.85, hasDisplayStand: false, hasNeckTassel: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Jade Concert', values: { glazeStyle: 'jade_porcelain', accentColor: '', bodyPlumpness: 1.18, hasDisplayStand: true, hasNeckTassel: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Melody', values: { glazeStyle: 'cobalt_celadon', accentColor: '#00E5FF', bodyPlumpness: 1.02, hasDisplayStand: true, hasNeckTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Kiln with Cord', values: { glazeStyle: 'terracotta_kiln', accentColor: '#FF9E2C', bodyPlumpness: 1.10, hasDisplayStand: false, hasNeckTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['carved_wooden_pan_flute', 'glazed_ceramic_tea_caddy', 'brass_songbook_music_box', 'embroidered_bard_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, makeBonePivot, makeMat, makeMesh,
        makeLoftSurface, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['cobalt_celadon', 'terracotta_kiln', 'jade_porcelain'], 'cobalt_celadon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.20, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasNeckTassel = options.hasNeckTassel !== undefined ? Boolean(options.hasNeckTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, bodyPlumpness, hasDisplayStand, hasNeckTassel, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: glazeStyle === 'jade_porcelain' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        cobalt_celadon: { ceramic: '#2659B8', trim: '#D8A94E', cloth: '#C93B4B', wood: '#7C4F2A', bisque: '#D9C5A8', glow: '#4DE3FF', decalInk: '#F6E2B3' },
        terracotta_kiln: { ceramic: '#B85A3A', trim: '#D4A24C', cloth: '#2D6B5E', wood: '#6A4224', bisque: '#C9A989', glow: '#FF9E2C', decalInk: '#FFF2D6' },
        jade_porcelain: { ceramic: '#348C6F', trim: '#E5BE5C', cloth: '#9E3349', wood: '#5E3B22', bisque: '#E2D8C5', glow: '#66FFE0', decalInk: '#FFF5D6' }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.cobalt_celadon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyPlumpness,
        hasDisplayStand,
        hasNeckTassel,
        halfLen: 0.205 * S,
        rDepth: 0.082 * S * bodyPlumpness,
        rHeight: 0.062 * S * bodyPlumpness,
        mouthX: -0.056 * S,
        mouthLen: 0.118 * S,
        standBaseH: 0.022 * S,
        standLiftY: hasDisplayStand ? 0.108 * S : 0.062 * S * bodyPlumpness + 0.006 * S,
        tiltRad: hasDisplayStand ? 0.24 : 0.0
    });

    const matCeramic = makeMat('mat_ocarina_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06,
        clearcoat: 0.72, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matBisque = makeMat('mat_ocarina_bisque', 'stone_mineral', {
        color: pal.bisque, roughness: 0.86, metalness: 0.0, microKind: 'stone'
    });
    const matBore = makeMat('mat_ocarina_bore', 'stone_mineral', {
        color: '#1A1C22', roughness: 0.92, metalness: 0.0
    });
    const matGold = makeMat('mat_ocarina_gold', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matCloth = makeMat('mat_tassel_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_ocarina_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ocarina_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.decalInk;
        for (let i = 0; i < 3; i++) {
            const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
            const px = cx + Math.cos(a) * rOuter * 0.36;
            const py = cy + Math.sin(a) * rOuter * 0.36;
            ctx.beginPath();
            ctx.moveTo(px, py - rOuter * 0.24);
            ctx.lineTo(px + rOuter * 0.21, py + rOuter * 0.14);
            ctx.lineTo(px - rOuter * 0.21, py + rOuter * 0.14);
            ctx.closePath();
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy + rOuter * 0.03, rOuter * 0.10, 0, Math.PI * 2);
        ctx.fillStyle = pal.ceramic;
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.cobalt_celadon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ocarina_ceramic) matByName.mat_ocarina_ceramic.color.set(p.ceramic);
        if (matByName.mat_ocarina_gold) matByName.mat_ocarina_gold.color.set(p.trim);
        if (matByName.mat_tassel_cloth) matByName.mat_tassel_cloth.color.set(p.cloth);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_ocarina_bisque) matByName.mat_ocarina_bisque.color.set(p.bisque);
        if (matByName.mat_ocarina_rune_glow) {
            matByName.mat_ocarina_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_ocarina_rune_glow, g, 0.25);
            setNightEmissive(matByName.mat_ocarina_rune_glow, g, 1.45);
        }
    });

    // Parametric sweet-potato chamber spine & cross-section evaluator (u in [0, 1] from -X bass bulb to +X treble tip)
    const evalChamber = (uRaw) => {
        const u = Math.max(0, Math.min(1, uRaw));
        const x = -L.halfLen + u * (L.halfLen * 2);
        const swell = Math.pow(Math.sin(Math.pow(u, 0.74) * Math.PI), 0.72);
        const ry = Math.max(0.003 * S, L.rHeight * swell);
        const rz = Math.max(0.003 * S, L.rDepth * swell * (1.04 - 0.14 * u));
        const yCenter = Math.sin(u * Math.PI) * 0.008 * S + u * u * 0.012 * S;
        const zCenter = -Math.sin(u * Math.PI) * 0.014 * S + (u - 0.35) * (u - 0.35) * 0.022 * S;
        return { x, yCenter, zCenter, ry, rz };
    };

    const evalChamberTopY = (u, zLocal) => {
        const c = evalChamber(u);
        const nz = Math.max(-0.92, Math.min(0.92, (zLocal - c.zCenter) / Math.max(1e-4, c.rz)));
        return c.yCenter + c.ry * Math.sqrt(Math.max(0.04, 1 - nz * nz));
    };

    const evalChamberBotY = (u, zLocal) => {
        const c = evalChamber(u);
        const nz = Math.max(-0.92, Math.min(0.92, (zLocal - c.zCenter) / Math.max(1e-4, c.rz)));
        return c.yCenter - c.ry * 0.76 * Math.sqrt(Math.max(0.04, 1 - nz * nz));
    };

    // Build cross-section profile (cos -> N=+Y, sin -> B=+Z; flattened belly for ny < 0)
    const chamberRing = [];
    const ringCount = 16;
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const cy = Math.cos(a);
        const cz = Math.sin(a);
        chamberRing.push([cy < 0 ? cy * 0.76 : cy, cz]);
    }

    const corePivot = makeBonePivot('core_pivot', animGroup, [0, L.standLiftY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-180, 180], z: [-15, 15] }
    });
    const bodyTiltOffset = makeOffsetGroup(corePivot, 'ocarina_pose_offset', { rot: [L.tiltRad, 0, 0], pos: [0, 0, 0] });

    // Primary Ceramic Sweet Potato Chamber
    const uSamples = [0.0, 0.03, 0.09, 0.18, 0.30, 0.44, 0.58, 0.72, 0.84, 0.93, 0.98, 1.0];
    const chamberPath = [];
    const chamberStations = [];
    for (const u of uSamples) {
        const c = evalChamber(u);
        chamberPath.push([c.x, c.yCenter, c.zCenter]);
        const endCap = (u === 0 || u === 1);
        chamberStations.push({
            t: u,
            profile: chamberRing,
            scaleX: endCap ? 0.002 * S : c.ry,
            scaleY: endCap ? 0.002 * S : c.rz
        });
    }
    const chamberGeo = makeLoftSurface(chamberPath, chamberStations, {
        tubularSeg: 24, radialSeg: ringCount, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const chamberMesh = markNamedPart(makeMesh('ocarina_ceramic_chamber', chamberGeo, matCeramic));
    bodyTiltOffset.add(chamberMesh);
    chamberGeo.dispose();

    // Unglazed kiln-fired bisque resting ring on underside
    const uFoot = 0.44;
    const cFoot = evalChamber(uFoot);
    const footY = evalChamberBotY(uFoot, cFoot.zCenter);
    const footGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.046 * S, 0.006 * S], [0.034 * S, 0.006 * S], [0.030 * S, 0.002 * S], [0, 0.002 * S]
    ], 16);
    const footMesh = makeMesh('ocarina_bisque_kiln_foot', footGeo, matBisque);
    footMesh.position.set(cFoot.x, footY - 0.002 * S, cFoot.zCenter);
    bodyTiltOffset.add(footMesh);
    footGeo.dispose();

    // Protruding Ceramic Mouthpiece Stem (+Z from front-left shoulder)
    const uMouth = (L.mouthX + L.halfLen) / (L.halfLen * 2);
    const cMouth = evalChamber(uMouth);
    const mouthStartZ = cMouth.zCenter + cMouth.rz * 0.48;
    const mouthEndZ = cMouth.zCenter + cMouth.rz + L.mouthLen * 0.68;
    const mouthPath = [
        [L.mouthX, cMouth.yCenter - 0.004 * S, mouthStartZ],
        [L.mouthX, cMouth.yCenter - 0.007 * S, mouthStartZ + (mouthEndZ - mouthStartZ) * 0.42],
        [L.mouthX, cMouth.yCenter - 0.011 * S, mouthStartZ + (mouthEndZ - mouthStartZ) * 0.78],
        [L.mouthX, cMouth.yCenter - 0.014 * S, mouthEndZ]
    ];
    const mouthRing = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        mouthRing.push([Math.cos(a), Math.sin(a)]);
    }
    const mouthGeo = makeLoftSurface(mouthPath, [
        { t: 0.0, profile: mouthRing, scaleX: 0.034 * S, scaleY: 0.029 * S },
        { t: 0.42, profile: mouthRing, scaleX: 0.025 * S, scaleY: 0.020 * S },
        { t: 0.78, profile: mouthRing, scaleX: 0.022 * S, scaleY: 0.014 * S },
        { t: 1.0, profile: mouthRing, scaleX: 0.020 * S, scaleY: 0.011 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    bodyTiltOffset.add(markNamedPart(makeMesh('ocarina_mouthpiece_stem', mouthGeo, matCeramic)));
    mouthGeo.dispose();

    // Gilded brass ferrule band wrapping mouthpiece neck
    const bandZ = mouthStartZ + (mouthEndZ - mouthStartZ) * 0.46;
    const bandY = cMouth.yCenter - 0.008 * S;
    const bandPath = [
        [L.mouthX, bandY + 0.001 * S, bandZ - 0.016 * S],
        [L.mouthX, bandY, bandZ],
        [L.mouthX, bandY - 0.001 * S, bandZ + 0.016 * S]
    ];
    const bandGeo = bakeConvexEdgeHighlight(makeLoftSurface(bandPath, [
        { t: 0.0, profile: mouthRing, scaleX: 0.0278 * S, scaleY: 0.0225 * S },
        { t: 0.5, profile: mouthRing, scaleX: 0.0286 * S, scaleY: 0.0232 * S },
        { t: 1.0, profile: mouthRing, scaleX: 0.0265 * S, scaleY: 0.0208 * S }
    ], { tubularSeg: 8, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }));
    bodyTiltOffset.add(markNamedPart(makeMesh('ocarina_mouthpiece_gold_band', bandGeo, matGold)));
    bandGeo.dispose();

    // Mouthpiece tip windway slit + ceramic lip rim
    const windwayMesh = makeMesh('ocarina_windway_slit', makeRoundedBox(0.022 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2), matBore);
    windwayMesh.position.set(L.mouthX, cMouth.yCenter - 0.014 * S, mouthEndZ - 0.001 * S);
    bodyTiltOffset.add(windwayMesh);

    // Underside fipple / labium acoustic sound hole (below mouthpiece junction)
    const labiumZ = cMouth.zCenter + cMouth.rz * 0.36;
    const labiumY = evalChamberBotY(uMouth, labiumZ);
    const labiumFrame = makeMesh('ocarina_labium_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.4)), matGold);
    labiumFrame.position.set(L.mouthX, labiumY + 0.001 * S, labiumZ);
    bodyTiltOffset.add(labiumFrame);

    const labiumBore = makeMesh('ocarina_labium_window', makeRoundedBox(0.020 * S, 0.007 * S, 0.014 * S, 0.002 * S, 1, 2.2), matBore);
    labiumBore.position.set(L.mouthX, labiumY - 0.0015 * S, labiumZ);
    bodyTiltOffset.add(labiumBore);

    // 10 Top Finger Holes (8 main + 2 sub-holes in ergonomic left/right arcs)
    const topHoles = [
        // Left hand 4 main + 1 sub
        { id: 'l1', u: 0.16, dz: -0.022, r: 0.0125 },
        { id: 'l2', u: 0.25, dz: -0.032, r: 0.0135 },
        { id: 'l3', u: 0.35, dz: -0.031, r: 0.0130 },
        { id: 'l4', u: 0.44, dz: -0.020, r: 0.0115 },
        { id: 'ls', u: 0.31, dz: -0.006, r: 0.0072 },
        // Right hand 4 main + 1 sub
        { id: 'r1', u: 0.54, dz: -0.006, r: 0.0135 },
        { id: 'r2', u: 0.63, dz: -0.016, r: 0.0130 },
        { id: 'r3', u: 0.72, dz: -0.014, r: 0.0120 },
        { id: 'r4', u: 0.81, dz: -0.003, r: 0.0102 },
        { id: 'rs', u: 0.67, dz: 0.008, r: 0.0068 }
    ];
    for (const h of topHoles) {
        const c = evalChamber(h.u);
        const hz = c.zCenter + h.dz * S;
        const hy = evalChamberTopY(h.u, hz);
        const hr = h.r * S;
        const slopeX = (evalChamberTopY(Math.min(0.98, h.u + 0.02), hz) - evalChamberTopY(Math.max(0.02, h.u - 0.02), hz)) / (0.04 * L.halfLen * 2);
        const slopeZ = (evalChamberTopY(h.u, hz + 0.008 * S) - evalChamberTopY(h.u, hz - 0.008 * S)) / (0.016 * S);

        const holeGrp = makeGroup(`ocarina_hole_${h.id}_grp`);
        holeGrp.position.set(c.x, hy - 0.0015 * S, hz);
        holeGrp.rotation.set(Math.atan(slopeZ) * 0.85, 0, Math.atan(slopeX) * 0.85);

        const rimGeo = makeLatheProfile([
            [hr * 0.82, 0], [hr * 1.24, 0], [hr * 1.26, 0.0035 * S], [hr * 0.86, 0.0042 * S], [hr * 0.82, 0.002 * S]
        ], 12);
        holeGrp.add(makeMesh(`ocarina_hole_rim_${h.id}`, rimGeo, matBisque));
        rimGeo.dispose();

        const boreGeo = makeLatheProfile([
            [0, 0.0028 * S], [hr * 0.84, 0.0028 * S], [hr * 0.84, 0.0044 * S], [0, 0.0044 * S]
        ], 10);
        holeGrp.add(makeMesh(`ocarina_hole_bore_${h.id}`, boreGeo, matBore, false));
        boreGeo.dispose();

        bodyTiltOffset.add(holeGrp);
    }

    // 2 Underside Thumb Holes for back_34 / underside authenticity
    for (const th of [
        { id: 'thumb_l', u: 0.34, dz: -0.022, r: 0.0130 },
        { id: 'thumb_r', u: 0.62, dz: -0.014, r: 0.0125 }
    ]) {
        const c = evalChamber(th.u);
        const hz = c.zCenter + th.dz * S;
        const hy = evalChamberBotY(th.u, hz);
        const hr = th.r * S;
        const tRimGeo = makeLatheProfile([
            [hr * 0.82, -0.0035 * S], [hr * 1.22, -0.0035 * S], [hr * 1.22, 0.001 * S], [hr * 0.82, 0.001 * S]
        ], 12);
        const tRim = makeMesh(`ocarina_${th.id}_rim`, tRimGeo, matBisque);
        tRim.position.set(c.x, hy, hz);
        bodyTiltOffset.add(tRim);
        tRimGeo.dispose();

        const tBoreGeo = makeLatheProfile([
            [0, -0.0038 * S], [hr * 0.82, -0.0038 * S], [hr * 0.82, -0.001 * S], [0, -0.001 * S]
        ], 10);
        const tBore = makeMesh(`ocarina_${th.id}_bore`, tBoreGeo, matBore, false);
        tBore.position.set(c.x, hy, hz);
        bodyTiltOffset.add(tBore);
        tBoreGeo.dispose();
    }

    // Gilded decorative shoulder collar rib + 3 inlaid luminous rune gems
    const uCollar = 0.11;
    const cCol = evalChamber(uCollar);
    const collarPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const ny = Math.cos(a);
        const nz = Math.sin(a);
        collarPts.push([
            cCol.x,
            cCol.yCenter + (ny < 0 ? ny * 0.76 : ny) * (cCol.ry + 0.0025 * S),
            cCol.zCenter + nz * (cCol.rz + 0.0025 * S)
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.0042 * S, 16, 6, { closed: true });
    bodyTiltOffset.add(makeMesh('ocarina_bass_gold_collar', collarGeo, matGold));
    collarGeo.dispose();

    const gemGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
    for (const [gi, gx, gy, gz] of [
        [1, L.mouthX, bandY + 0.022 * S, bandZ],
        [2, L.mouthX - 0.022 * S, bandY + 0.011 * S, bandZ],
        [3, L.mouthX + 0.022 * S, bandY + 0.011 * S, bandZ]
    ]) {
        const gem = makeMesh(`ocarina_rune_gem_${gi}`, gemGeo, matGlow, false);
        gem.position.set(gx, gy, gz);
        bodyTiltOffset.add(gem);
    }
    gemGeo.dispose();

    // Molded ceramic lanyard lug on rear-treble tail
    const uLug = 0.85;
    const cLug = evalChamber(uLug);
    const lugPos = [cLug.x, cLug.yCenter, cLug.zCenter - cLug.rz * 0.92];
    const lugPts = [
        [lugPos[0] - 0.010 * S, lugPos[1], lugPos[2] + 0.008 * S],
        [lugPos[0] - 0.008 * S, lugPos[1], lugPos[2] - 0.014 * S],
        [lugPos[0] + 0.008 * S, lugPos[1], lugPos[2] - 0.014 * S],
        [lugPos[0] + 0.010 * S, lugPos[1], lugPos[2] + 0.008 * S]
    ];
    const lugGeo = makeTaperedTube(lugPts, 0.0055 * S, 10, 6);
    bodyTiltOffset.add(markNamedPart(makeMesh('ocarina_lanyard_lug', lugGeo, matCeramic)));
    lugGeo.dispose();

    // Painted ceramic folkloric crest decal on upper-front shoulder
    mountSurfaceDecal('ocarina_ceramic_crest_decal', chamberMesh, matCrestDecal, [0.068 * S, 0.068 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [-0.045 * S, -0.022 * S],
        conformToSurface: 'auto', parent: bodyTiltOffset
    });

    // Optional Carved Walnut Display Cradle Stand
    if (hasDisplayStand) {
        const standGroup = makeGroup('ocarina_display_stand');
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.standBaseH, 0.135 * S, 0.009 * S, 2, 2.35));
        const plinthMesh = markNamedPart(makeMesh('stand_walnut_plinth', plinthGeo, matWood));
        plinthMesh.position.set(-0.01 * S, L.standBaseH * 0.5, -0.005 * S);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        const trimPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4));
        const trimPlate = makeMesh('stand_brass_nameplate', trimPlateGeo, matGold);
        trimPlate.position.set(-0.01 * S, L.standBaseH * 0.5, 0.064 * S);
        standGroup.add(trimPlate);
        trimPlateGeo.dispose();

        for (const [si, ux] of [['l', 0.28], ['r', 0.68]]) {
            const c = evalChamber(ux);
            const botYLocal = evalChamberBotY(ux, c.zCenter);
            const worldBotY = L.standLiftY + botYLocal * Math.cos(L.tiltRad) - c.zCenter * Math.sin(L.tiltRad);
            const postH = Math.max(0.036 * S, worldBotY - L.standBaseH + 0.016 * S);

            const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, postH, 0.056 * S, 0.007 * S, 2, 2.3));
            const postMesh = makeMesh(`stand_cradle_post_${si}`, postGeo, matWood);
            postMesh.position.set(c.x, L.standBaseH + postH * 0.5 - 0.006 * S, c.zCenter);
            standGroup.add(postMesh);
            postGeo.dispose();

            // U-shaped cradle saddle + burgundy velvet cushion hugging the ceramic hull
            const cradlePts = [
                [c.x, worldBotY + 0.022 * S, c.zCenter - c.rz * 0.72],
                [c.x, worldBotY + 0.002 * S, c.zCenter - c.rz * 0.34],
                [c.x, worldBotY - 0.004 * S, c.zCenter],
                [c.x, worldBotY + 0.002 * S, c.zCenter + c.rz * 0.36],
                [c.x, worldBotY + 0.020 * S, c.zCenter + c.rz * 0.68]
            ];
            const cradleGeo = makeTaperedTube(cradlePts, 0.0105 * S, 12, 8, { profile: 'rect', aspect: 1.35, normalHint: [1, 0, 0] });
            standGroup.add(makeMesh(`stand_cradle_arm_${si}`, cradleGeo, matWood));
            cradleGeo.dispose();

            const padPts = cradlePts.map(([px, py, pz]) => [px, py + 0.0065 * S, pz]);
            const padGeo = makeTaperedTube(padPts, 0.0068 * S, 10, 6, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });
            standGroup.add(makeMesh(`stand_velvet_pad_${si}`, padGeo, matCloth));
            padGeo.dispose();
        }
        animGroup.add(standGroup);
    }

    // Optional Braided Silk Neck Cord + Skinned Tassel (tassel_pivot -> tassel_1..3_bone)
    if (hasNeckTassel) {
        const anchorLocal = new THREE.Vector3(lugPos[0], lugPos[1], lugPos[2] - 0.012 * S);
        anchorLocal.applyEuler(new THREE.Euler(L.tiltRad, 0, 0));
        const ax = anchorLocal.x;
        const ay = L.standLiftY + anchorLocal.y;
        const az = anchorLocal.z;

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [ax, ay, az], {
            role: 'tassel_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-45, 45], z: [-35, 35] }
        });

        // Ceramic bead + brass cap at tassel root
        const beadGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        const beadMesh = makeMesh('ocarina_cord_ceramic_bead', beadGeo, matCeramic);
        beadMesh.position.set(0.010 * S, -0.012 * S, -0.018 * S);
        tasselPivot.add(beadMesh);
        beadGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.0095 * S, -0.012 * S], [0, -0.012 * S]
        ], 10);
        const capMesh = makeMesh('ocarina_tassel_brass_cap', capGeo, matGold);
        capMesh.position.set(0.016 * S, -0.018 * S, -0.028 * S);
        tasselPivot.add(capMesh);
        capGeo.dispose();

        // Keep draped silk tassel strictly above floor plane (y >= 0.018 * S)
        const maxDrop = Math.min(0.072 * S, Math.max(0.024 * S, ay - 0.020 * S));
        const tasselPts = [
            [0, 0, 0],
            [0.014 * S, -maxDrop * 0.34, -0.026 * S],
            [0.028 * S, -maxDrop * 0.72, -0.056 * S],
            [0.036 * S, -maxDrop, -0.088 * S]
        ];
        const tasselRadii = [0.0045 * S, 0.0065 * S, 0.0115 * S, 0.0145 * S];
        const tasselRig = makeSkinnedTube('ocarina_silk_tassel', tasselPts, tasselRadii, matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            pinRoot: true, ignoreGroundAlign: true, tubularSeg: 12, radialSeg: 8
        });
        markNamedPart(tasselRig.mesh);

        // Soft braided neck cord loop resting behind the ocarina
        const loopY = Math.max(0.012 * S, hasDisplayStand ? 0.016 * S : 0.014 * S);
        const cordPts = [
            [ax, ay, az],
            [ax + 0.025 * S, ay * 0.65, az - 0.040 * S],
            [ax - 0.030 * S, loopY, az - 0.095 * S],
            [-0.080 * S, loopY, az - 0.115 * S],
            [-0.145 * S, loopY, az - 0.065 * S],
            [-0.095 * S, loopY, az - 0.025 * S],
            [ax - 0.020 * S, ay * 0.58, az - 0.028 * S],
            [ax, ay, az]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0042 * S, 24, 6);
        animGroup.add(makeMesh('ocarina_braided_neck_cord', cordGeo, matCloth));
        cordGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.standLiftY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ocarina_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}