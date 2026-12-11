// Asset: tambourine | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Upright concert tambourine with beveled wood hoop, tensioned calfskin head, recessed twin-zill bays, ergonomic grip & optional silk ribbons.

export const meta = {
    id: 'tambourine',
    name: 'Concert Tambourine',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'percussion_prop', 'stage_accessory'],
    sceneTags: ['tambourine', 'percussion', 'music', 'instrument', 'stage', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_walnut', options: ['classic_walnut', 'stage_crimson', 'celestial_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rimDiameter: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        jingleRows: { type: 'select', group: 'structure', default: 'double', options: ['single', 'double'] },
        hasRibbons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Concert Double', values: { colorway: 'classic_walnut', accentColor: '', rimDiameter: 0.34, jingleRows: 'double', hasRibbons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Single', values: { colorway: 'celestial_ivory', accentColor: '', rimDiameter: 0.26, jingleRows: 'single', hasRibbons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Festival', values: { colorway: 'stage_crimson', accentColor: '', rimDiameter: 0.42, jingleRows: 'double', hasRibbons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stage Spotlight Night', values: { colorway: 'stage_crimson', accentColor: '#FF9E2C', rimDiameter: 0.34, jingleRows: 'double', hasRibbons: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ivory Single Ribbon', values: { colorway: 'celestial_ivory', accentColor: '#00E5FF', rimDiameter: 0.38, jingleRows: 'single', hasRibbons: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_guitar', 'stage_microphone_stand', 'snare_drum_stand', 'wooden_maracas_pair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_walnut', 'stage_crimson', 'celestial_ivory'], 'classic_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rimDiameter = clamp(options.rimDiameter, 0.26, 0.42, 0.34);
    const jingleRows = pick(options.jingleRows, ['single', 'double'], 'double');
    const hasRibbons = options.hasRibbons !== undefined ? Boolean(options.hasRibbons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, rimDiameter, jingleRows, hasRibbons, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_walnut: { wood: '#9C6B3F', woodDark: '#633F20', head: '#F2E4C9', brass: '#D8A64A', steel: '#BCC8D4', grip: '#4A311E', ribbon: '#C93B4B', ribbonAlt: '#D8A64A', glow: '#FF9E2C', ink: '#6E4726' },
        stage_crimson: { wood: '#A82F3E', woodDark: '#591A24', head: '#F7ECD8', brass: '#E2B454', steel: '#C2CEDB', grip: '#2D323A', ribbon: '#2F6FD6', ribbonAlt: '#F2C94C', glow: '#FF5C8A', ink: '#7A1E2B' },
        celestial_ivory: { wood: '#E5D3B3', woodDark: '#9A7C54', head: '#FFF8EB', brass: '#D4A24C', steel: '#B8C4D0', grip: '#3A4A5E', ribbon: '#2F6FD6', ribbonAlt: '#56A846', glow: '#00E5FF', ink: '#3B5998' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isDouble = jingleRows === 'double';
    const L = strictLayout({
        S,
        rOuter: (rimDiameter * 0.5) * S,
        wallThick: 0.016 * S,
        rInner: (rimDiameter * 0.5 - 0.016) * S,
        rHead: (rimDiameter * 0.5 - 0.008) * S,
        rimDepth: (isDouble ? 0.084 : 0.058) * S,
        halfD: (isDouble ? 0.042 : 0.029) * S,
        centerY: (rimDiameter * 0.5 + 0.008) * S,
        slotLen: 0.054 * S,
        slotH: 0.020 * S,
        rZill: 0.023 * S,
        zillThick: 0.0036 * S,
        rTack: 0.0055 * S,
        rPin: 0.0022 * S,
        rThumb: 0.014 * S,
        gripY: 0.012 * S
    });

    const matWood = makeMat('mat_tamb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_tamb_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matHead = makeMat('mat_tamb_head', 'organic_skin', {
        color: pal.head, roughness: 0.66, metalness: 0.01, microKind: 'leather'
    });
    const matBrass = makeMat('mat_tamb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_tamb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_tamb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matRibbon = makeMat('mat_tamb_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matRibbonAlt = makeMat('mat_tamb_ribbon_alt', 'cloth_accent', {
        color: pal.ribbonAlt, roughness: 0.48, metalness: 0.06, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_tamb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeadDecal = makeCanvasDecal('mat_tamb_head_rosette', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const r0 = r * 0.34, r1 = i % 2 === 0 ? r * 0.78 : r * 0.62;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.strokeStyle = i % 2 === 0 ? pal.brass : pal.ink;
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.stroke();
        }
        ctx.fillStyle = pal.ink;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.head;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONCERT', cx, cy - 10, r * 0.85);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SERIES', cx, cy + 20, r * 0.72);
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.64, metalness: 0.04 });

    const matInnerLabel = makeCanvasDecal('mat_tamb_inner_label', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EFE1C4';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 22px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', cx, cy - 16, r * 1.4);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('PERCUSSION', cx, cy + 12, r * 1.45);
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tamb_wood) matByName.mat_tamb_wood.color.set(p.wood);
        if (matByName.mat_tamb_wood_dark) matByName.mat_tamb_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tamb_head) matByName.mat_tamb_head.color.set(p.head);
        if (matByName.mat_tamb_brass) matByName.mat_tamb_brass.color.set(p.brass);
        if (matByName.mat_tamb_grip) matByName.mat_tamb_grip.color.set(p.grip);
        if (matByName.mat_tamb_ribbon) matByName.mat_tamb_ribbon.color.set(p.ribbon);
        if (matByName.mat_tamb_ribbon_alt) matByName.mat_tamb_ribbon_alt.color.set(p.ribbonAlt);
        if (matByName.mat_tamb_glow) {
            matByName.mat_tamb_glow.color.set(g);
            setDayEmissive(matByName.mat_tamb_glow, g, 0.20);
            setNightEmissive(matByName.mat_tamb_glow, g, 1.45);
        }
    });

    const hoopSegs = lodSeg(36, 20);
    const bev = 0.0045 * S;
    const hoopProfile = [
        [L.rInner, -L.halfD + bev],
        [L.rInner + bev, -L.halfD],
        [L.rOuter - bev, -L.halfD],
        [L.rOuter, -L.halfD + bev],
        [L.rOuter + 0.002 * S, -L.halfD + 0.010 * S],
        [L.rOuter, -L.halfD + 0.015 * S],
        [L.rOuter, L.halfD - 0.015 * S],
        [L.rOuter + 0.002 * S, L.halfD - 0.010 * S],
        [L.rOuter, L.halfD - bev],
        [L.rOuter - bev, L.halfD],
        [L.rInner + bev, L.halfD],
        [L.rInner, L.halfD - bev],
        [L.rInner, -L.halfD + bev]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopProfile, hoopSegs));
    const hoopMesh = markNamedPart(makeMesh('tamb_hoop_shell', hoopGeo, matWood));
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, L.centerY, 0);
    animGroup.add(hoopMesh);

    const innerPlyGeo = makeLatheProfile([
        [L.rInner - 0.003 * S, -L.halfD + 0.010 * S],
        [L.rInner + 0.002 * S, -L.halfD + 0.010 * S],
        [L.rInner + 0.002 * S, L.halfD - 0.018 * S],
        [L.rInner - 0.003 * S, L.halfD - 0.018 * S],
        [L.rInner - 0.003 * S, -L.halfD + 0.010 * S]
    ], hoopSegs);
    const innerPly = markNamedPart(makeMesh('tamb_inner_ply', innerPlyGeo, matWoodDark));
    innerPly.rotation.x = Math.PI * 0.5;
    innerPly.position.set(0, L.centerY, 0);
    animGroup.add(innerPly);

    const ringPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        ringPts.push([Math.cos(a) * (L.rOuter + 0.0035 * S), Math.sin(a) * (L.rOuter + 0.0035 * S), 0]);
    }
    const bindGeo = makeTaperedTube(ringPts, 0.0032 * S, { closed: true, tubularSeg: 32, radialSeg: 6, profile: 'round' });
    const bindFront = markNamedPart(makeMesh('tamb_binding_front', bindGeo, matBrass));
    bindFront.position.set(0, L.centerY, L.halfD - 0.006 * S);
    const bindBack = markNamedPart(makeMesh('tamb_binding_back', bindGeo, matWoodDark));
    bindBack.position.set(0, L.centerY, -L.halfD + 0.006 * S);
    animGroup.add(bindFront, bindBack);
    bindGeo.dispose();

    const headZFront = L.halfD - 0.005 * S;
    const headZBack = L.halfD - 0.015 * S;
    const headGeo = makeLatheProfile([
        [0, headZBack],
        [L.rHead, headZBack],
        [L.rHead, headZFront],
        [0, headZFront]
    ], hoopSegs);
    const drumhead = markNamedPart(makeMesh('tamb_drumhead', headGeo, matHead));
    drumhead.rotation.x = Math.PI * 0.5;
    drumhead.position.set(0, L.centerY, 0);
    animGroup.add(drumhead);

    const rosetteDia = L.rInner * 1.66;
    mountSurfaceDecal('tamb_head_rosette', drumhead, matHeadDecal, [rosetteDia, rosetteDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    const labelDia = L.rInner * 0.68;
    mountSurfaceDecal('tamb_inner_label', drumhead, matInnerLabel, [labelDia, labelDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const zillGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.zillThick * 0.45],
        [L.rZill * 0.42, -L.zillThick * 0.55],
        [L.rZill * 0.96, -L.zillThick * 0.08],
        [L.rZill, 0.0005 * S],
        [L.rZill * 0.95, L.zillThick * 0.16],
        [L.rZill * 0.38, L.zillThick * 0.72],
        [0, L.zillThick * 0.68]
    ], lodSeg(12, 8)));

    const slotGeo = makeRecessedPanel(
        L.wallThick + 0.006 * S, L.slotLen, L.slotH,
        0.0038 * S, 0.009 * S, 0.0018 * S, { upAxis: '+x' }
    );

    const rowConfigs = isDouble
        ? [
            { tag: 'f', count: 8, zOff: 0.011 * S, aStart: -40, aEnd: 220 },
            { tag: 'b', count: 7, zOff: -0.018 * S, aStart: -22, aEnd: 202 }
        ]
        : [{ tag: 'm', count: 8, zOff: -0.006 * S, aStart: -40, aEnd: 220 }];

    const rSlotCenter = L.rInner + L.wallThick * 0.5;
    for (const row of rowConfigs) {
        for (let i = 0; i < row.count; i++) {
            const t = row.count > 1 ? i / (row.count - 1) : 0.5;
            const deg = row.aStart + t * (row.aEnd - row.aStart);
            const rad = (deg * Math.PI) / 180;
            const bayGroup = makeGroup(`tamb_jingle_bay_${row.tag}_${i + 1}`);
            bayGroup.position.set(
                Math.cos(rad) * rSlotCenter,
                L.centerY + Math.sin(rad) * rSlotCenter,
                row.zOff
            );
            bayGroup.rotation.z = rad;

            const bezel = makeMesh(`tamb_slot_${row.tag}_${i + 1}`, slotGeo, matWoodDark);
            bayGroup.add(bezel);

            makeStrutBetween(
                `tamb_pin_${row.tag}_${i + 1}`,
                [0, -L.slotLen * 0.48, 0],
                [0, L.slotLen * 0.48, 0],
                L.rPin, matSteel, { parent: bayGroup, embed: 0.002 * S, radialSeg: 6 }
            );

            const zillA = makeMesh(`tamb_zill_${row.tag}_${i + 1}_a`, zillGeo, matBrass);
            zillA.position.set(0.001 * S, -0.0042 * S, 0);
            const zillB = makeMesh(`tamb_zill_${row.tag}_${i + 1}_b`, zillGeo, matBrass);
            zillB.rotation.z = Math.PI;
            zillB.position.set(0.001 * S, 0.0042 * S, 0);
            bayGroup.add(zillA, zillB);

            if (i === 0) markNamedPart(bayGroup);
            animGroup.add(bayGroup);
        }
    }
    zillGeo.dispose();
    slotGeo.dispose();

    const gripPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = ((-120 + (i / 10) * 60) * Math.PI) / 180;
        gripPts.push([Math.cos(a) * (L.rOuter + 0.002 * S), L.centerY + Math.sin(a) * (L.rOuter + 0.002 * S), -0.003 * S]);
    }
    const gripGeo = makeTaperedTube(gripPts, L.halfD * 0.78, {
        profile: 'd_trim', aspect: 0.42, tubularSeg: 14, radialSeg: 8, normalHint: [0, 0, 1]
    });
    const gripWrap = markNamedPart(makeMesh('tamb_grip_wrap', gripGeo, matGrip));
    animGroup.add(gripWrap);

    const gripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, L.rimDepth + 0.006 * S, 0.004 * S, 1, 2.5));
    for (const [idx, angDeg] of [-120, -60].entries()) {
        const rad = (angDeg * Math.PI) / 180;
        const cap = makeMesh(`tamb_grip_cap_${idx === 0 ? 'l' : 'r'}`, gripCapGeo, matBrass);
        cap.position.set(Math.cos(rad) * (L.rOuter + 0.001 * S), L.centerY + Math.sin(rad) * (L.rOuter + 0.001 * S), 0);
        cap.rotation.z = rad;
        animGroup.add(cap);
    }
    gripCapGeo.dispose();

    const thumbRad = (-50 * Math.PI) / 180;
    const thumbGroup = markNamedPart(makeGroup('tamb_thumb_hole'));
    thumbGroup.position.set(Math.cos(thumbRad) * rSlotCenter, L.centerY + Math.sin(thumbRad) * rSlotCenter, -0.004 * S);
    thumbGroup.rotation.z = thumbRad;
    const ferruleGeo = makeLatheProfile([
        [L.rThumb * 0.72, -L.wallThick * 0.62],
        [L.rThumb, -L.wallThick * 0.62],
        [L.rThumb * 1.12, -L.wallThick * 0.45],
        [L.rThumb * 1.12, L.wallThick * 0.45],
        [L.rThumb, L.wallThick * 0.62],
        [L.rThumb * 0.72, L.wallThick * 0.62],
        [L.rThumb * 0.72, -L.wallThick * 0.62]
    ], 12);
    const thumbFerrule = makeMesh('tamb_thumb_ferrule', ferruleGeo, matBrass);
    thumbFerrule.rotation.z = -Math.PI * 0.5;
    const thumbRecess = makeMesh('tamb_thumb_recess', makeLatheProfile([[0, -L.wallThick * 0.50], [L.rThumb * 0.74, -L.wallThick * 0.50], [L.rThumb * 0.74, L.wallThick * 0.50], [0, L.wallThick * 0.50]], 10), matWoodDark);
    thumbRecess.rotation.z = -Math.PI * 0.5;
    thumbGroup.add(thumbFerrule, thumbRecess);
    animGroup.add(thumbGroup);
    ferruleGeo.dispose();

    const scarfCleat = makeMesh('tamb_scarf_cleat', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.008 * S, L.rimDepth * 0.62, 0.003 * S, 1, 2.4)), matBrass);
    scarfCleat.position.set(0, L.centerY - L.rInner + 0.004 * S, -0.008 * S);
    animGroup.add(scarfCleat);

    const tackGeo = makeLatheProfile([
        [0, 0],
        [L.rTack, 0],
        [L.rTack * 0.92, L.rTack * 0.45],
        [L.rTack * 0.45, L.rTack * 0.78],
        [0, L.rTack * 0.85]
    ], 8);
    const studGeo = makeLatheProfile([
        [0, 0],
        [L.rTack * 1.15, 0],
        [L.rTack * 0.95, L.rTack * 0.65],
        [0, L.rTack * 0.72]
    ], 8);
    for (let i = 0; i < 16; i++) {
        const rad = (i / 16) * Math.PI * 2;
        const isCardinal = i % 4 === 0;
        const m = makeMesh(isCardinal ? `tamb_led_stud_${i / 4 + 1}` : `tamb_tack_${i + 1}`, isCardinal ? studGeo : tackGeo, isCardinal ? matGlow : matBrass, !isCardinal);
        m.position.set(
            Math.cos(rad) * (L.rOuter + 0.001 * S),
            L.centerY + Math.sin(rad) * (L.rOuter + 0.001 * S),
            L.halfD - 0.011 * S
        );
        m.rotation.z = rad - Math.PI * 0.5;
        animGroup.add(m);
    }
    tackGeo.dispose();
    studGeo.dispose();

    if (hasRibbons) {
        const ribRad = (-132 * Math.PI) / 180;
        const rx = Math.cos(ribRad) * (L.rOuter + 0.006 * S);
        const ry = L.centerY + Math.sin(ribRad) * (L.rOuter + 0.006 * S);
        const eyelet = markNamedPart(makeMesh('tamb_ribbon_eyelet', makeLatheProfile([
            [0.005 * S, -0.004 * S], [0.011 * S, -0.004 * S], [0.011 * S, 0.004 * S], [0.005 * S, 0.004 * S], [0.005 * S, -0.004 * S]
        ], 10), matBrass));
        eyelet.position.set(rx, ry, 0);
        eyelet.rotation.y = Math.PI * 0.5;
        animGroup.add(eyelet);

        const ribbonDefs = [
            { name: 'tamb_ribbon_main', mat: matRibbon, pts: [[rx, ry, 0.004 * S], [rx - 0.032 * S, ry - 0.042 * S, 0.018 * S], [rx - 0.068 * S, Math.max(0.024 * S, ry - 0.082 * S), -0.010 * S], [rx - 0.110 * S, 0.016 * S, 0.014 * S]] },
            { name: 'tamb_ribbon_accent', mat: matRibbonAlt, pts: [[rx, ry, -0.004 * S], [rx - 0.026 * S, ry - 0.048 * S, -0.022 * S], [rx - 0.056 * S, Math.max(0.022 * S, ry - 0.076 * S), -0.042 * S], [rx - 0.092 * S, 0.018 * S, -0.026 * S]] },
            { name: 'tamb_ribbon_short', mat: matRibbon, pts: [[rx, ry, 0], [rx - 0.042 * S, ry - 0.028 * S, 0.024 * S], [rx - 0.082 * S, Math.max(0.026 * S, ry - 0.056 * S), 0.032 * S]] }
        ];
        for (const rDef of ribbonDefs) {
            const rGeo = makeTaperedTube(rDef.pts, [0.010 * S, 0.014 * S, 0.013 * S, 0.007 * S].slice(0, rDef.pts.length), {
                profile: 'ribbon', aspect: 0.18, tubularSeg: 14, radialSeg: 6, normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(rDef.name, rGeo, rDef.mat));
        }
    }

    addSocket('grip', animGroup, [0, L.gripY, 0], [0, 0, 0], { provides: 'prop_small', accepts: [] });
    addSocket('top_mount', animGroup, [0, L.centerY + L.rOuter, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_tambourine_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}