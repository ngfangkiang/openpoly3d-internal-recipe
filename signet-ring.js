// Asset: signet_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Royal heirloom signet ring on optional velvet display plinth (loot_pickup / handheld_showcase).
// Sculpted lofted comfort-fit shank, octagonal bezel with 512px heraldic crest decal, core gem pivot, and optional shoulder gems.

export const meta = {
    id: 'signet_ring',
    name: 'Royal Signet Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_ring', 'quest_heirloom'],
    sceneTags: ['ring', 'signet', 'jewelry', 'loot', 'pickup', 'royal', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasCushionStand: { type: 'boolean', group: 'structure', default: true },
        hasSideGems: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Gold Signet',
            values: { rarity: 'legendary', accentColor: '', bandWidth: 1.0, hasCushionStand: true, hasSideGems: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sterling Band',
            values: { rarity: 'rare', accentColor: '', bandWidth: 0.80, hasCushionStand: false, hasSideGems: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Imperial Heirloom',
            values: { rarity: 'legendary', accentColor: '', bandWidth: 1.25, hasCushionStand: true, hasSideGems: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Arcane Runic Signet',
            values: { rarity: 'epic', accentColor: '#00E5FF', bandWidth: 1.05, hasCushionStand: true, hasSideGems: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Loose Noble Signet',
            values: { rarity: 'epic', accentColor: '#FF3B6B', bandWidth: 1.15, hasCushionStand: false, hasSideGems: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'royal_crown_relic', 'wax_seal_stamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLoftSurface, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandWidth = clamp(options.bandWidth, 0.80, 1.25, 1.0);
    const hasCushionStand = options.hasCushionStand !== undefined ? Boolean(options.hasCushionStand) : true;
    const hasSideGems = options.hasSideGems !== undefined ? Boolean(options.hasSideGems) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bandWidth, hasCushionStand, hasSideGems, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: {
            metal: '#C2CDD8', trim: '#8E99A8', inlay: '#26344A',
            velvet: '#254C8F', wood: '#6E4726', gem: '#2F81F7', crest: '#D8ECFF'
        },
        epic: {
            metal: '#D99B78', trim: '#C8A662', inlay: '#2C1E38',
            velvet: '#5B2C6F', wood: '#5A3A22', gem: '#A371F7', crest: '#F3D8FF'
        },
        legendary: {
            metal: '#DFB04F', trim: '#B9822D', inlay: '#241B1E',
            velvet: '#8E2434', wood: '#5C371E', gem: '#E82E5B', crest: '#FFE49E'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const standH = hasCushionStand ? 0.118 * S : 0;
    const rRing = 0.132 * S;
    const rBandThick = 0.024 * S;
    const L = strictLayout({
        S,
        bandWidth,
        hasCushionStand,
        hasSideGems,
        standH,
        rRing,
        rBandThick,
        bandHalfW: 0.044 * bandWidth * S,
        ringCenterY: standH + rRing + rBandThick * 0.35 - (hasCushionStand ? 0.022 * S : 0),
        bezelAng: 0.66,
        rBezel: 0.078 * (0.85 + 0.15 * bandWidth) * S,
        bezelH: 0.036 * S,
        rCoreGem: 0.020 * S,
        rSideGem: 0.014 * S,
        standR: 0.188 * S,
        woodH: 0.046 * S,
        pillowH: 0.072 * S,
        plateW: 0.098 * S,
        plateH: 0.028 * S
    });

    const matMetal = makeMat('mat_ring_metal', 'primary_surface', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        weathering: 'subtle', aoAxis: 'radial_x'
    });
    const matTrim = makeMat('mat_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        weathering: 'subtle', aoAxis: 'radial_x'
    });
    const matInlay = makeMat('mat_signet_inlay', 'stone_mineral', {
        color: pal.inlay, roughness: 0.44, metalness: 0.08
    });
    const matGem = makeMat('mat_signet_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18, hdrMetalness: 0.35,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });

    const matCrestDecal = makeCanvasDecal('mat_signet_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.strokeStyle = pal.crest;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.012;
        ctx.setLineDash([w * 0.025, w * 0.018]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.crest;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.38, cy + r * 0.22);
        ctx.quadraticCurveTo(cx, cy + r * 0.62, cx, cy + r * 0.62);
        ctx.quadraticCurveTo(cx, cy + r * 0.62, cx - r * 0.38, cy + r * 0.22);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx - r * 0.30, cy - r * 0.30);
        ctx.lineTo(cx - r * 0.36, cy - r * 0.54);
        ctx.lineTo(cx - r * 0.14, cy - r * 0.40);
        ctx.lineTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.14, cy - r * 0.40);
        ctx.lineTo(cx + r * 0.36, cy - r * 0.54);
        ctx.lineTo(cx + r * 0.30, cy - r * 0.30);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.08);
        ctx.lineTo(cx + r * 0.20, cy + r * 0.16);
        ctx.lineTo(cx, cy + r * 0.42);
        ctx.lineTo(cx - r * 0.20, cy + r * 0.16);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.32, metalness: 0.42,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.95 : 0.14,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matNameplateDecal = makeCanvasDecal('mat_stand_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD63';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.04, h * 0.12, w * 0.92, h * 0.76);
        ctx.fillStyle = '#FFF3D1';
        ctx.font = `bold ${Math.round(h * 0.38)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REX SIGNET', w * 0.5, h * 0.52, w * 0.80);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ring_metal) matByName.mat_ring_metal.color.set(p.metal);
        if (matByName.mat_ring_trim) matByName.mat_ring_trim.color.set(p.trim);
        if (matByName.mat_signet_inlay) matByName.mat_signet_inlay.color.set(p.inlay);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_signet_gem) {
            matByName.mat_signet_gem.color.set(g);
            setDayEmissive(matByName.mat_signet_gem, g, 0.28);
            setNightEmissive(matByName.mat_signet_gem, g, 1.35);
        }
        if (matByName.mat_signet_crest_decal) {
            setDayEmissive(matByName.mat_signet_crest_decal, g, 0.14);
            setNightEmissive(matByName.mat_signet_crest_decal, g, 0.95);
        }
    });

    const makeOctagonPts = (r, chamfer = 0.92) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI * 0.25);
            pts.push([Math.cos(a) * r * chamfer, Math.sin(a) * r * chamfer]);
        }
        return pts;
    };

    const comfortProfile = [
        [-1.0, -0.55], [-0.88, -0.92], [-0.42, -1.0], [0.42, -1.0], [0.88, -0.92],
        [1.0, -0.55], [0.96, 0.28], [0.68, 0.86], [0.0, 1.0], [-0.68, 0.86], [-0.96, 0.28]
    ];

    const ringGroup = makeGroup('ring_body_group');
    ringGroup.position.set(0, L.ringCenterY, 0);
    animGroup.add(ringGroup);

    const hoopSteps = 32;
    const hoopPath = [];
    const hoopStations = [];
    const innerStations = [];
    for (let i = 0; i < hoopSteps; i++) {
        const t = i / hoopSteps;
        const theta = t * Math.PI * 2;
        const py = Math.cos(theta) * L.rRing;
        const pz = Math.sin(theta) * L.rRing;
        hoopPath.push([0, py, pz]);

        let diff = Math.abs(theta - L.bezelAng);
        if (diff > Math.PI) diff = Math.PI * 2 - diff;
        const crownFactor = Math.exp(-(diff * diff) / 0.58);
        const wHalf = L.bandHalfW * (0.68 + 0.72 * crownFactor);
        const thick = L.rBandThick * (0.78 + 0.62 * crownFactor);

        hoopStations.push({ t, profile: comfortProfile, scaleX: wHalf, scaleY: thick });
        innerStations.push({ t, profile: 'circle', scaleX: wHalf * 0.62, scaleY: thick * 0.24 });
    }

    const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(hoopPath, hoopStations, {
        tubularSeg: 32, radialSeg: 11, closed: true, normalHint: [1, 0, 0]
    }));
    ringGroup.add(markNamedPart(makeMesh('ring_shank_hoop', shankGeo, matMetal)));
    shankGeo.dispose();

    const innerPath = hoopPath.map(([, y, z]) => {
        const rScale = (L.rRing - L.rBandThick * 0.72) / L.rRing;
        return [0, y * rScale, z * rScale];
    });
    const innerBandGeo = makeLoftSurface(innerPath, innerStations, {
        tubularSeg: 28, radialSeg: 8, closed: true, normalHint: [1, 0, 0]
    });
    ringGroup.add(makeMesh('ring_inner_liner', innerBandGeo, matTrim));
    innerBandGeo.dispose();

    for (const [si, sgn] of [[-1, -1], [1, 1]]) {
        const railPts = [];
        for (let i = 0; i < 24; i++) {
            const theta = (i / 24) * Math.PI * 2;
            let diff = Math.abs(theta - L.bezelAng);
            if (diff > Math.PI) diff = Math.PI * 2 - diff;
            const cf = Math.exp(-(diff * diff) / 0.58);
            const xOff = sgn * L.bandHalfW * (0.66 + 0.70 * cf);
            const rRail = L.rRing + L.rBandThick * (0.36 + 0.34 * cf);
            railPts.push([xOff, Math.cos(theta) * rRail, Math.sin(theta) * rRail]);
        }
        const railGeo = makeTaperedTube(railPts, 0.0068 * S, 24, 6, { closed: true, normalHint: [1, 0, 0] });
        ringGroup.add(makeMesh(`ring_millgrain_rail_${si < 0 ? 'r' : 'l'}`, railGeo, matTrim));
        railGeo.dispose();
    }

    const bezelFrame = makeGroup('signet_bezel_frame');
    const bezelR = L.rRing + L.rBandThick * 1.05;
    bezelFrame.position.set(0, Math.cos(L.bezelAng) * bezelR, Math.sin(L.bezelAng) * bezelR);
    bezelFrame.rotation.x = L.bezelAng;
    ringGroup.add(bezelFrame);

    const bezelBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctagonPts(L.rBezel * 0.96, 1.0), L.bezelH, 0.006 * S, { axis: 'y', bevelSegments: 2 }
    ));
    const bezelBase = makeMesh('signet_bezel_base', bezelBaseGeo, matMetal);
    bezelBase.position.y = -L.bezelH * 0.10;
    bezelFrame.add(markNamedPart(bezelBase));
    bezelBaseGeo.dispose();

    const galleryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeOctagonPts(L.rBezel * 1.08, 1.0), L.bezelH * 0.44, 0.004 * S, { axis: 'y', bevelSegments: 2 }
    ));
    const galleryMesh = makeMesh('signet_bezel_gallery', galleryGeo, matTrim);
    galleryMesh.position.y = L.bezelH * 0.32;
    bezelFrame.add(galleryMesh);
    galleryGeo.dispose();

    const tableGeo = makeBeveledExtrude(
        makeOctagonPts(L.rBezel * 0.84, 1.0), 0.012 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
    );
    const tableMesh = makeMesh('signet_bezel_table', tableGeo, matInlay);
    tableMesh.position.y = L.bezelH * 0.56;
    bezelFrame.add(markNamedPart(tableMesh));
    tableGeo.dispose();

    mountSurfaceDecal('signet_crest_decal', tableMesh, matCrestDecal, [L.rBezel * 1.48, L.rBezel * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: bezelFrame
    });

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bezelH * 0.86, 0.020 * S, 0.004 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const prong = makeMesh(`signet_bezel_prong_${i + 1}`, prongGeo, matMetal);
        prong.position.set(Math.cos(a) * L.rBezel * 0.94, L.bezelH * 0.22, Math.sin(a) * L.rBezel * 0.94);
        prong.rotation.y = -a + Math.PI * 0.25;
        bezelFrame.add(prong);
    }
    prongGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`signet_bezel_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(a) * L.rBezel * 1.05, L.bezelH * 0.34, Math.sin(a) * L.rBezel * 1.05);
        bezelFrame.add(stud);
    }
    studGeo.dispose();

    const crownSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCoreGem * 1.25, 0], [L.rCoreGem * 1.32, 0.014 * S], [L.rCoreGem * 0.90, 0.020 * S], [0, 0.016 * S]
    ], 8));
    const crownSeat = makeMesh('signet_crown_gem_seat', crownSeatGeo, matTrim);
    crownSeat.position.set(0, L.bezelH * 0.42, -L.rBezel * 0.96);
    crownSeat.rotation.x = -0.35;
    bezelFrame.add(crownSeat);
    crownSeatGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', bezelFrame, [0, L.bezelH * 0.60, -L.rBezel * 1.02], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)));
    coreGemGeo.scale(1.0, 0.85, 1.0);
    corePivot.add(markNamedPart(makeMesh('signet_core_gem', coreGemGeo, matGem)));
    coreGemGeo.dispose();

    const underArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandHalfW * 1.55, 0.016 * S, L.rBezel * 1.15, 0.004 * S, 2, 2.2));
    const underArch = makeMesh('signet_under_bezel_arch', underArchGeo, matTrim);
    underArch.position.y = -L.bezelH * 0.48;
    bezelFrame.add(underArch);
    underArchGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [ri, angSign] of [[1, 1], [2, -1]]) {
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const u = k / 6;
                const theta = L.bezelAng + angSign * (0.30 + u * 0.58);
                const rSurf = L.rRing + L.rBandThick * (1.16 - 0.34 * u);
                const xPos = sgn * L.bandHalfW * (0.98 - 0.32 * u);
                pts.push([xPos, Math.cos(theta) * rSurf, Math.sin(theta) * rSurf]);
            }
            const ribGeo = makeTaperedTube(pts, [0.0085 * S, 0.0068 * S, 0.0045 * S], 10, 6, { profile: 'd_trim' });
            ringGroup.add(makeMesh(`ring_shoulder_rib_${side}_${ri}`, ribGeo, matTrim));
            ribGeo.dispose();
        }
    }

    const hallmarkAng = L.bezelAng + Math.PI;
    const hallmarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandHalfW * 1.05, 0.012 * S, 0.032 * S, 0.004 * S, 2, 2.3));
    const hallmarkMesh = makeMesh('ring_rear_hallmark', hallmarkGeo, matTrim);
    hallmarkMesh.position.set(0, Math.cos(hallmarkAng) * (L.rRing + L.rBandThick * 0.72), Math.sin(hallmarkAng) * (L.rRing + L.rBandThick * 0.72));
    hallmarkMesh.rotation.x = hallmarkAng;
    ringGroup.add(hallmarkMesh);
    hallmarkGeo.dispose();

    if (hasSideGems) {
        const sideSeatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSideGem * 1.28, 0], [L.rSideGem * 1.34, 0.012 * S], [L.rSideGem * 0.92, 0.016 * S], [0, 0.012 * S]
        ], 8));
        const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSideGem, 0)));
        sideGemGeo.scale(1.0, 0.72, 1.0);

        for (const [tag, angOffset] of [['upper', -0.46], ['lower', 0.46]]) {
            const theta = L.bezelAng + angOffset;
            const rPos = L.rRing + L.rBandThick * 1.02;
            const seat = makeMesh(`ring_side_gem_seat_${tag}`, sideSeatGeo, matTrim);
            seat.position.set(0, Math.cos(theta) * rPos, Math.sin(theta) * rPos);
            seat.rotation.x = theta;
            ringGroup.add(seat);

            const gem = makeMesh(`ring_side_gem_${tag}`, sideGemGeo, matGem);
            gem.position.set(0, Math.cos(theta) * (rPos + 0.013 * S), Math.sin(theta) * (rPos + 0.013 * S));
            gem.rotation.x = theta;
            ringGroup.add(gem);
        }
        sideSeatGeo.dispose();
        sideGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const scrollPts = [];
            for (let k = 0; k <= 8; k++) {
                const u = k / 8;
                const theta = L.bezelAng - 0.62 + u * 1.24;
                const wave = Math.sin(u * Math.PI * 2) * 0.008 * S;
                const rPos = L.rRing + L.rBandThick * (0.94 + 0.16 * Math.sin(u * Math.PI));
                scrollPts.push([sgn * (L.bandHalfW * 0.86 + wave), Math.cos(theta) * rPos, Math.sin(theta) * rPos]);
            }
            const scrollGeo = makeTaperedTube(scrollPts, 0.0062 * S, 12, 6, { profile: 'round' });
            ringGroup.add(makeMesh(`ring_shoulder_scroll_${side}`, scrollGeo, matMetal));
            scrollGeo.dispose();
        }
    }

    if (hasCushionStand) {
        const standGroup = makeGroup('display_cushion_stand');
        animGroup.add(standGroup);

        const woodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeOctagonPts(L.standR, 1.0), L.woodH, 0.006 * S, { axis: 'y', bevelSegments: 2 }
        ));
        const woodBase = makeMesh('stand_wood_base', woodGeo, matWood);
        woodBase.position.y = L.woodH * 0.5;
        standGroup.add(markNamedPart(woodBase));
        woodGeo.dispose();

        const brassTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeOctagonPts(L.standR * 0.93, 1.0), 0.014 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }
        ));
        const brassTrim = makeMesh('stand_brass_trim', brassTrimGeo, matTrim);
        brassTrim.position.y = L.woodH + 0.004 * S;
        standGroup.add(brassTrim);
        brassTrimGeo.dispose();

        const pillowGeo = makeRoundedBox(L.standR * 1.48, L.pillowH, L.standR * 1.48, 0.028 * S, 3, 2.35, 0.90);
        const pillow = makeMesh('stand_velvet_pillow', pillowGeo, matVelvet);
        pillow.position.y = L.woodH + L.pillowH * 0.48;
        standGroup.add(markNamedPart(pillow));
        pillowGeo.dispose();

        const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bandHalfW * 2.15, 0.022 * S, 0.072 * S, 0.006 * S, 2, 2.3));
        const cradle = makeMesh('stand_ring_cradle', cradleGeo, matTrim);
        cradle.position.y = L.standH - 0.010 * S;
        standGroup.add(cradle);
        cradleGeo.dispose();

        const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.015 * S, 0.004 * S], [0.018 * S, 0.014 * S], [0.010 * S, 0.024 * S], [0, 0.028 * S]
        ], 10));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const tassel = makeMesh(`stand_corner_tassel_${i + 1}`, tasselGeo, matTrim);
            tassel.position.set(Math.cos(a) * L.standR * 0.86, L.woodH + 0.006 * S, Math.sin(a) * L.standR * 0.86);
            standGroup.add(tassel);
        }
        tasselGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, 0.010 * S, 0.002 * S, 1, 2.2));
        const plateMesh = makeMesh('stand_nameplate', plateGeo, matTrim);
        plateMesh.position.set(0, L.woodH * 0.50, L.standR * 0.924);
        standGroup.add(plateMesh);
        plateGeo.dispose();

        mountSurfaceDecal('stand_nameplate_decal', plateMesh, matNameplateDecal, [L.plateW * 0.88, L.plateH * 0.78], {
            face: '+z', surfaceOffset: 0.0035 * S, parent: standGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_signet_ring_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}