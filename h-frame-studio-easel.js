// Asset: h_frame_studio_easel | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: Locking studio casters, tilting H-frame mast, brass ratchet track, pull-out supply drawer, stretched painted canvas, palette & clip lamp

export const meta = {
    id: 'h_frame_studio_easel',
    name: 'H-Frame Studio Easel',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_easel', 'adjustable_mast', 'openable_drawer', 'surface_placement'],
    sceneTags: ['easel', 'art', 'studio', 'painting', 'furniture', 'wood', 'creator_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'beech_brass', options: ['beech_brass', 'walnut_bronze', 'studio_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 1.88, min: 1.62, max: 2.14, step: 0.10 },
        hasCanvas: { type: 'boolean', group: 'structure', default: true },
        hasClipLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Beech Studio Hero',
            values: { colorway: 'beech_brass', accentColor: '', mastHeight: 1.88, hasCanvas: true, hasClipLamp: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Frame',
            values: { colorway: 'beech_brass', accentColor: '', mastHeight: 1.62, hasCanvas: false, hasClipLamp: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Walnut Atelier',
            values: { colorway: 'walnut_bronze', accentColor: '', mastHeight: 2.14, hasCanvas: true, hasClipLamp: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Late Night Painting',
            values: { colorway: 'studio_ebony', accentColor: '#FF9E2C', mastHeight: 1.98, hasCanvas: true, hasClipLamp: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Daylight Canvas Only',
            values: { colorway: 'walnut_bronze', accentColor: '#00E5FF', mastHeight: 1.78, hasCanvas: true, hasClipLamp: false, openAmount: 0.2, nightMode: false }
        }
    },
    relatedAssets: ['artist_supply_taboret', 'wooden_drafting_stool', 'studio_flat_file_cabinet', 'gallery_spotlight_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['beech_brass', 'walnut_bronze', 'studio_ebony'], 'beech_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 1.62, 2.14, 1.88);
    const hasCanvas = options.hasCanvas !== undefined ? Boolean(options.hasCanvas) : true;
    const hasClipLamp = options.hasClipLamp !== undefined ? Boolean(options.hasClipLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasCanvas, hasClipLamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        beech_brass: {
            wood: '#C89B63', woodDark: '#8F6438', metal: '#D4A24C', iron: '#3A414A',
            rubber: '#262A30', canvas: '#F6F0E4', ceramic: '#4B7D8C', glow: '#FFBE55'
        },
        walnut_bronze: {
            wood: '#7A4F2B', woodDark: '#523219', metal: '#C48E48', iron: '#2F343C',
            rubber: '#22262B', canvas: '#F4EDE0', ceramic: '#C95A49', glow: '#FF9E2C'
        },
        studio_ebony: {
            wood: '#3D424B', woodDark: '#262A32', metal: '#C6D0DC', iron: '#1E2228',
            rubber: '#1A1D22', canvas: '#F8F4EC', ceramic: '#E2A642', glow: '#FFE082'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.beech_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const L = strictLayout({
        S,
        mastH: mastHeight * S,
        baseHalfW: 0.29 * S,
        baseD: 0.68 * S,
        skidW: 0.064 * S,
        skidH: 0.056 * S,
        casterH: 0.054 * S,
        rWheel: 0.024 * S,
        hingeY: 0.114 * S,
        hingeZ: 0.06 * S,
        uprightHalfW: 0.22 * S,
        uprightW: 0.050 * S,
        uprightD: 0.048 * S,
        centerMastW: 0.062 * S,
        centerMastD: 0.054 * S,
        shelfLocalY: 0.68 * S,
        ledgeW: 0.68 * S,
        ledgeD: 0.135 * S,
        ledgeH: 0.036 * S,
        drawerW: 0.42 * S,
        drawerH: 0.088 * S,
        drawerD: 0.125 * S,
        drawerStroke: 0.16 * S,
        canvasW: 0.56 * S,
        canvasH: Math.min(0.74 * S, (mastHeight - 1.02) * S),
        canvasD: 0.034 * S,
        rKnob: 0.024 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_easel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_easel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matBrass = makeMat('mat_easel_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_easel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_easel_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matCanvas = makeMat('mat_easel_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth' });
    const matCeramic = makeMat('mat_easel_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.22, metalness: 0.04 });
    const matPaintRed = makeMat('mat_paint_red', 'secondary_trim', { color: '#D64545', roughness: 0.32, metalness: 0.04 });
    const matPaintBlue = makeMat('mat_paint_blue', 'secondary_trim', { color: '#2F6FD6', roughness: 0.32, metalness: 0.04 });
    const matPaintGold = makeMat('mat_paint_gold', 'secondary_trim', { color: '#E8B638', roughness: 0.32, metalness: 0.04 });
    const matPaintGreen = makeMat('mat_paint_green', 'secondary_trim', { color: '#3E8E5A', roughness: 0.32, metalness: 0.04 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matArtwork = makeCanvasDecal('decal_studio_painting', (ctx, w, h) => {
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.58);
        sky.addColorStop(0, '#5A8EC4');
        sky.addColorStop(0.55, '#9BC2DF');
        sky.addColorStop(1, '#F6D7A7');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#FFE89E';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.28, w * 0.095, 0, Math.PI * 2);
        ctx.fill();

        const clouds = [[0.22, 0.20, 0.14, 0.045], [0.46, 0.16, 0.17, 0.042], [0.78, 0.20, 0.11, 0.036]];
        ctx.fillStyle = 'rgba(255,248,236,0.78)';
        for (const [cx, cy, rx, ry] of clouds) {
            ctx.beginPath();
            ctx.ellipse(w * cx, h * cy, w * rx, h * ry, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#6B7EA3';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.56);
        ctx.quadraticCurveTo(w * 0.28, h * 0.38, w * 0.56, h * 0.50);
        ctx.quadraticCurveTo(w * 0.80, h * 0.42, w, h * 0.52);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#739856';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.64);
        ctx.quadraticCurveTo(w * 0.35, h * 0.52, w * 0.68, h * 0.62);
        ctx.quadraticCurveTo(w * 0.86, h * 0.68, w, h * 0.60);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#D9B368';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.76);
        ctx.quadraticCurveTo(w * 0.48, h * 0.68, w, h * 0.78);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#E8D8BE';
        ctx.fillRect(w * 0.58, h * 0.52, w * 0.16, h * 0.13);
        ctx.fillStyle = '#C4583B';
        ctx.beginPath();
        ctx.moveTo(w * 0.55, h * 0.53);
        ctx.lineTo(w * 0.66, h * 0.45);
        ctx.lineTo(w * 0.77, h * 0.53);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2B5138';
        const trees = [[0.24, 0.66, 0.038, 0.18], [0.31, 0.69, 0.032, 0.14], [0.82, 0.67, 0.036, 0.16]];
        for (const [tx, ty, tw, th] of trees) {
            ctx.beginPath();
            ctx.ellipse(w * tx, h * (ty - th * 0.45), w * tw, h * th * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = 'rgba(255,250,240,0.28)';
        ctx.lineWidth = 4;
        for (let i = 0; i < 18; i++) {
            const bx = ((i * 53) % 86 + 7) * 0.01 * w;
            const by = ((i * 37) % 74 + 14) * 0.01 * h;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + w * 0.07, by - h * 0.012);
            ctx.stroke();
        }
        ctx.strokeStyle = '#E6DCC8';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.beech_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_easel_wood) matByName.mat_easel_wood.color.set(p.wood);
        if (matByName.mat_easel_wood_dark) matByName.mat_easel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_easel_brass) matByName.mat_easel_brass.color.set(p.metal);
        if (matByName.mat_easel_iron) matByName.mat_easel_iron.color.set(p.iron);
        if (matByName.mat_easel_ceramic) matByName.mat_easel_ceramic.color.set(p.ceramic);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.20);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // ---- 1. Stationary H-Frame Floor Base & Locking Casters ----
    const baseGroup = makeGroup('easel_base_group');
    animGroup.add(baseGroup);
    const skidCenterY = L.casterH + L.skidH * 0.5 - 0.004 * S;

    const wheelGeo = makeLatheProfile([
        [0, -0.013 * S], [L.rWheel * 0.85, -0.013 * S], [L.rWheel, -0.009 * S],
        [L.rWheel, 0.009 * S], [L.rWheel * 0.85, 0.013 * S], [0, 0.013 * S]
    ], 12);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S],
        [L.rKnob, 0.016 * S], [L.rKnob, 0.032 * S], [L.rKnob * 0.65, 0.036 * S], [0, 0.036 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(
            `easel_base_skid_${tagX}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.baseD, 0.010 * S, 2, smooth)),
            matWood
        ));
        skid.position.set(sx * L.baseHalfW, skidCenterY, 0);
        baseGroup.add(skid);

        for (const sz of [-1, 1]) {
            const tag = `${tagX}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.baseHalfW;
            const cz = sz * (L.baseD * 0.5 - 0.075 * S);
            const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(cx, L.rWheel, cz);
            const yoke = makeMesh(`caster_yoke_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.006 * S, 1, 2.5), matIron);
            yoke.position.set(cx, L.rWheel + 0.018 * S, cz);
            const plate = makeMesh(`caster_plate_${tag}`, makeRoundedBox(0.052 * S, 0.010 * S, 0.056 * S, 0.003 * S, 1, 2.6), matBrass);
            plate.position.set(cx, L.casterH, cz);
            const brake = makeMesh(`caster_brake_${tag}`, makeRoundedBox(0.018 * S, 0.008 * S, 0.034 * S, 0.003 * S, 1, 2.6), matBrass);
            brake.position.set(cx, L.rWheel + 0.008 * S, cz + sz * 0.028 * S);
            brake.rotation.x = sz * 0.35;
            baseGroup.add(wheel, yoke, plate, brake);
        }

        const clevis = markNamedPart(makeMesh(
            `base_hinge_clevis_${tagX}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.072 * S, 0.008 * S, 2, 2.5)),
            matIron
        ));
        clevis.position.set(sx * (L.uprightHalfW + 0.044 * S), L.hingeY - 0.012 * S, L.hingeZ);
        baseGroup.add(clevis);

        const hingeKnob = makeMesh(`base_hinge_knob_${tagX}`, knobGeo, matBrass);
        hingeKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hingeKnob.position.set(sx * (L.uprightHalfW + 0.056 * S), L.hingeY, L.hingeZ);
        baseGroup.add(hingeKnob);
    }

    const crossSpanW = L.baseHalfW * 2 - L.skidW + 0.024 * S;
    const crossFront = markNamedPart(makeMesh(
        'easel_base_cross_front',
        makeRoundedBox(crossSpanW, L.skidH - 0.010 * S, 0.058 * S, 0.008 * S, 2, smooth),
        matWoodDark
    ));
    crossFront.position.set(0, skidCenterY, 0.17 * S);
    const crossRear = markNamedPart(makeMesh(
        'easel_base_cross_rear',
        makeRoundedBox(crossSpanW, L.skidH - 0.010 * S, 0.064 * S, 0.008 * S, 2, smooth),
        matWoodDark
    ));
    crossRear.position.set(0, skidCenterY, -0.19 * S);
    const rearAnchor = makeMesh('base_rear_strut_anchor', makeRoundedBox(0.090 * S, 0.044 * S, 0.068 * S, 0.008 * S, 2, 2.5), matBrass);
    rearAnchor.position.set(0, skidCenterY + L.skidH * 0.5 + 0.012 * S, -0.19 * S);
    baseGroup.add(crossFront, crossRear, rearAnchor);

    // ---- 2. Hinged H-Frame Mast Assembly ----
    const mastTiltRad = -(0.11 + openAmount * 0.11);
    const easelMastPivot = markNamedPart(mountPivotAtLocal('easel_mast_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'mast_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-22, 8] }, defaultOpenRatio: openAmount
    }));
    const easelMastOff = makeOffsetGroup(easelMastPivot, 'easel_mast_offset', { rot: [mastTiltRad, 0, 0] });

    const mastLocalTopY = L.mastH - L.hingeY;
    const uprightLen = mastLocalTopY + 0.02 * S;
    const centerMastLen = mastLocalTopY + 0.14 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const upright = markNamedPart(makeMesh(
            `mast_upright_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, uprightLen, L.uprightD, 0.009 * S, 2, smooth)),
            matWood
        ));
        upright.position.set(sx * L.uprightHalfW, uprightLen * 0.5 - 0.02 * S, 0);
        easelMastOff.add(upright);
    }

    const centerMast = markNamedPart(makeMesh(
        'mast_center_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.centerMastW, centerMastLen, L.centerMastD, 0.010 * S, 2, smooth)),
        matWoodDark
    ));
    centerMast.position.set(0, centerMastLen * 0.5 + 0.02 * S, -0.006 * S);
    easelMastOff.add(centerMast);

    const ratchetTrack = markNamedPart(makeMesh(
        'mast_ratchet_track',
        makeRecessedPanel(0.036 * S, centerMastLen * 0.72, 0.016 * S, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' }),
        matBrass
    ));
    ratchetTrack.position.set(0, centerMastLen * 0.46, L.centerMastD * 0.5 - 0.002 * S);
    easelMastOff.add(ratchetTrack);

    for (let i = 0; i < 8; i++) {
        const ty = 0.24 * S + i * 0.145 * S;
        if (ty < mastLocalTopY - 0.12 * S) {
            const tooth = makeMesh(`ratchet_notch_${i}`, makeRoundedBox(0.024 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matIron);
            tooth.position.set(0, ty, L.centerMastD * 0.5 + 0.003 * S);
            easelMastOff.add(tooth);
        }
    }

    const rearGuideRail = makeMesh('mast_rear_guide_rail', makeRoundedBox(0.028 * S, centerMastLen * 0.78, 0.016 * S, 0.005 * S, 1, 2.5), matIron);
    rearGuideRail.position.set(0, centerMastLen * 0.48, -L.centerMastD * 0.5 - 0.008 * S);
    easelMastOff.add(rearGuideRail);

    const railSpanW = L.uprightHalfW * 2 - L.uprightW + 0.020 * S;
    const railDefs = [
        { name: 'mast_rail_bot', y: 0.06 * S, h: 0.052 * S },
        { name: 'mast_rail_mid', y: mastLocalTopY * 0.52, h: 0.048 * S },
        { name: 'mast_rail_top', y: mastLocalTopY - 0.06 * S, h: 0.058 * S }
    ];
    for (const rd of railDefs) {
        const rail = markNamedPart(makeMesh(
            rd.name,
            makeRoundedBox(railSpanW, rd.h, L.uprightD - 0.010 * S, 0.008 * S, 2, smooth),
            matWood
        ));
        rail.position.set(0, rd.y, 0);
        easelMastOff.add(rail);
        for (const sx of [-1, 1]) {
            const plate = makeMesh(`${rd.name}_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.046 * S, 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.6), matBrass);
            plate.position.set(sx * (L.uprightHalfW - 0.024 * S), rd.y, -L.uprightD * 0.5 - 0.003 * S);
            easelMastOff.add(plate);
        }
    }

    // Rear angled support brace & quadrant stay (gives strong back_34 silhouette)
    const rearBraceTopY = mastLocalTopY * 0.52;
    makeStrutBetween('mast_rear_brace_main', [0, rearBraceTopY, -0.028 * S], [0, 0.02 * S, -0.25 * S], [0.018 * S, 0.022 * S], matWoodDark, { parent: easelMastOff, embed: 0.02 * S });
    makeStrutBetween('mast_rear_stay_rod', [0, rearBraceTopY - 0.22 * S, -0.028 * S], [0, 0.04 * S, -0.22 * S], 0.010 * S, matBrass, { parent: easelMastOff, embed: 0.015 * S });
    const rearKnob = makeMesh('mast_rear_lock_knob', knobGeo, matBrass);
    rearKnob.rotation.x = -Math.PI * 0.5;
    rearKnob.position.set(0, rearBraceTopY, -0.048 * S);
    easelMastOff.add(rearKnob);

    // Top sliding canvas clamp
    const clampLocalY = L.shelfLocalY + L.ledgeH * 0.5 + L.canvasH + 0.032 * S;
    const topClamp = markNamedPart(makeMesh(
        'mast_top_canvas_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.064 * S, 0.095 * S, 0.010 * S, 2, smooth)),
        matWood
    ));
    topClamp.position.set(0, clampLocalY, 0.016 * S);
    const clampJaw = makeMesh('mast_top_clamp_jaw', makeRoundedBox(0.102 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.5), matRubber);
    clampJaw.position.set(0, clampLocalY - 0.024 * S, 0.042 * S);
    const clampKnob = makeMesh('mast_top_clamp_knob', knobGeo, matBrass);
    clampKnob.rotation.x = -Math.PI * 0.5;
    clampKnob.position.set(0, clampLocalY, -0.038 * S);
    easelMastOff.add(topClamp, clampJaw, clampKnob);

    // ---- 3. Adjustable Canvas Shelf Carriage & Pull-Out Supply Drawer ----
    const shelfCarriagePivot = markNamedPart(mountPivotAtLocal('shelf_carriage_pivot', easelMastOff, [0, L.shelfLocalY, 0.024 * S], {
        role: 'shelf_height', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.18 * S, 0.24 * S] }, defaultOpenRatio: 0.0
    }));

    const canvasLedge = markNamedPart(makeMesh(
        'easel_canvas_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.009 * S, 2, smooth)),
        matWood
    ));
    canvasLedge.position.set(0, 0, L.ledgeD * 0.5 - 0.012 * S);
    const ledgeLip = makeMesh(
        'easel_ledge_front_lip',
        makeRoundedBox(L.ledgeW - 0.016 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    ledgeLip.position.set(0, L.ledgeH * 0.5 + 0.006 * S, L.ledgeD - 0.020 * S);
    shelfCarriagePivot.add(canvasLedge, ledgeLip);

    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`shelf_gusset_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.030 * S, 0.110 * S, 0.095 * S, 0.006 * S, 2, 2.5), matIron);
        gusset.position.set(sx * L.uprightHalfW, -0.058 * S, 0.036 * S);
        shelfCarriagePivot.add(gusset);
    }

    const drawerCenterY = -L.ledgeH * 0.5 - L.drawerH * 0.5 - 0.008 * S;
    const drawerHousing = markNamedPart(makeMesh(
        'supply_drawer_housing',
        makeRecessedPanel(L.drawerW + 0.040 * S, L.drawerH + 0.028 * S, L.drawerD + 0.016 * S, 0.018 * S, L.drawerD * 0.85, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    drawerHousing.position.set(0, drawerCenterY, L.drawerD * 0.5 - 0.014 * S);
    shelfCarriagePivot.add(drawerHousing);

    const drawerSupplyPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', shelfCarriagePivot, [0, drawerCenterY, L.drawerD - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerSupplyOff = makeOffsetGroup(drawerSupplyPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'supply_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'supply_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.020 * S, 0.006 * S, 2, smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh(
        'supply_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.022 * S);
    drawerSupplyOff.add(drawerBox, drawerFront, drawerPull);

    const tubeMats = [matPaintRed, matPaintBlue, matPaintGold];
    for (let i = 0; i < 3; i++) {
        const tube = makeMesh(`drawer_paint_tube_${i}`, makeRoundedBox(0.082 * S, 0.018 * S, 0.020 * S, 0.007 * S, 1, 2.4), tubeMats[i]);
        tube.position.set(-0.11 * S + i * 0.105 * S, -0.018 * S, -0.056 * S);
        tube.rotation.y = (i - 1) * 0.12;
        drawerSupplyOff.add(tube);
    }

    // ---- 4. Optional Stretched Canvas, Palette & Brush Jar (hasCanvas) ----
    if (hasCanvas) {
        const canvasY = L.ledgeH * 0.5 + L.canvasH * 0.5 - 0.002 * S;
        const canvasMesh = markNamedPart(makeMesh(
            'studio_canvas_panel',
            bakeConvexEdgeHighlight(makeRoundedBox(L.canvasW, L.canvasH, L.canvasD, 0.006 * S, 2, 2.6)),
            matCanvas
        ));
        canvasMesh.position.set(0, canvasY, 0.028 * S);
        shelfCarriagePivot.add(canvasMesh);

        mountSurfaceDecal('canvas_artwork_decal', canvasMesh, matArtwork, [L.canvasW * 0.94, L.canvasH * 0.94], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: false
        });

        // Rear stretcher frame bars for rich back_34 view
        const braceV = makeMesh('canvas_rear_brace_v', makeRoundedBox(0.032 * S, L.canvasH - 0.04 * S, 0.016 * S, 0.003 * S, 1, 2.5), matWood);
        braceV.position.set(0, canvasY, 0.008 * S);
        const braceH = makeMesh('canvas_rear_brace_h', makeRoundedBox(L.canvasW - 0.04 * S, 0.032 * S, 0.014 * S, 0.003 * S, 1, 2.5), matWood);
        braceH.position.set(0, canvasY, 0.008 * S);
        shelfCarriagePivot.add(braceV, braceH);

        // Wooden kidney palette resting on right end of ledge
        const palPts = [
            [-0.075 * S, -0.045 * S], [0.010 * S, -0.062 * S], [0.088 * S, -0.030 * S],
            [0.092 * S, 0.038 * S], [0.022 * S, 0.066 * S], [-0.062 * S, 0.048 * S],
            [-0.088 * S, 0.004 * S]
        ];
        const paletteGeo = makeBeveledExtrude(palPts, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.020 * S, cornerSegments: 4 });
        const paletteMesh = markNamedPart(makeMesh('artist_wood_palette', paletteGeo, matWoodDark));
        paletteMesh.position.set(0.245 * S, L.ledgeH * 0.5 + 0.006 * S, 0.080 * S);
        paletteMesh.rotation.y = -0.28;
        shelfCarriagePivot.add(paletteMesh);
        paletteGeo.dispose();

        const dabMats = [matPaintRed, matPaintGold, matPaintBlue, matPaintGreen];
        for (let i = 0; i < dabMats.length; i++) {
            const ang = -0.9 + i * 0.62;
            const dab = makeMesh(`palette_paint_dab_${i}`, new THREE.SphereGeometry(0.011 * S, 8, 6), dabMats[i]);
            dab.scale.set(1.2, 0.45, 1.0);
            dab.position.set(0.245 * S + Math.cos(ang) * 0.046 * S, L.ledgeH * 0.5 + 0.013 * S, 0.080 * S + Math.sin(ang) * 0.034 * S);
            shelfCarriagePivot.add(dab);
        }

        // Glazed ceramic brush jar & 3 paintbrushes on left end of ledge
        const jarGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.034 * S, 0.032 * S], [0.032 * S, 0.086 * S],
            [0.026 * S, 0.094 * S], [0.020 * S, 0.094 * S], [0.020 * S, 0.020 * S], [0, 0.020 * S]
        ], 12);
        const brushJar = markNamedPart(makeMesh('studio_brush_jar', jarGeo, matCeramic));
        brushJar.position.set(-0.255 * S, L.ledgeH * 0.5 - 0.002 * S, 0.078 * S);
        shelfCarriagePivot.add(brushJar);
        jarGeo.dispose();

        const brushOffsets = [[-0.008 * S, 0.16, 0.12, matPaintRed], [0.004 * S, -0.14, 0.10, matPaintBlue], [0.010 * S, 0.05, -0.18, matPaintGold]];
        for (let i = 0; i < brushOffsets.length; i++) {
            const [bx, rz, rx, tipMat] = brushOffsets[i];
            const bGroup = makeGroup(`studio_brush_grp_${i}`);
            bGroup.position.set(-0.255 * S + bx, L.ledgeH * 0.5 + 0.024 * S, 0.078 * S);
            bGroup.rotation.set(rx, 0, rz);
            const handle = makeMesh(`studio_brush_handle_${i}`, makeRoundedBox(0.008 * S, 0.155 * S, 0.008 * S, 0.003 * S, 1, 2.4), matWoodDark);
            handle.position.y = 0.078 * S;
            const ferrule = makeMesh(`studio_brush_ferrule_${i}`, makeRoundedBox(0.010 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
            ferrule.position.y = 0.160 * S;
            const bristle = makeMesh(`studio_brush_tip_${i}`, makeRoundedBox(0.012 * S, 0.024 * S, 0.007 * S, 0.004 * S, 1, 2.2), tipMat);
            bristle.position.y = 0.180 * S;
            bGroup.add(handle, ferrule, bristle);
            shelfCarriagePivot.add(bGroup);
        }
    }

    // ---- 5. Optional Top Clip-On Studio Gooseneck Lamp (hasClipLamp) ----
    if (hasClipLamp) {
        const lampMountY = mastLocalTopY - 0.04 * S;
        const clipJaw = markNamedPart(makeMesh(
            'lamp_clip_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, 0.088 * S, 0.008 * S, 2, 2.5)),
            matIron
        ));
        clipJaw.position.set(0.11 * S, lampMountY, 0.005 * S);
        easelMastOff.add(clipJaw);

        const neckPts = [
            [0.11 * S, lampMountY + 0.02 * S, 0.02 * S],
            [0.10 * S, lampMountY + 0.15 * S, 0.07 * S],
            [0.05 * S, lampMountY + 0.21 * S, 0.17 * S],
            [0.01 * S, lampMountY + 0.17 * S, 0.25 * S]
        ];
        const neckGeo = makeTaperedTube(neckPts, [0.011 * S, 0.010 * S, 0.010 * S, 0.012 * S], 14, 8);
        const gooseneck = markNamedPart(makeMesh('lamp_gooseneck_arm', neckGeo, matBrass));
        easelMastOff.add(gooseneck);
        neckGeo.dispose();

        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.026 * S, 0.095 * S], [0.036 * S, 0.068 * S],
            [0.078 * S, 0], [0.068 * S, 0], [0.028 * S, 0.064 * S], [0, 0.078 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('lamp_reflector_shade', shadeGeo, matIron));
        lampShade.position.set(0.005 * S, lampMountY + 0.092 * S, 0.275 * S);
        lampShade.rotation.set(0.42, 0, -0.06);
        const lampBulb = markNamedPart(makeMesh('lamp_led_bulb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false));
        lampBulb.position.set(0.005 * S, lampMountY + 0.112 * S, 0.268 * S);
        easelMastOff.add(lampShade, lampBulb);
        shadeGeo.dispose();
    }

    wheelGeo.dispose();
    knobGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', shelfCarriagePivot, [0, L.ledgeH * 0.5, 0.065 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerSupplyOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', easelMastOff, [0, mastLocalTopY - 0.03 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_easel_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(easelMastOff, { name: 'col_easel_mast', type: 'box', parentNode: easelMastOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}