// Asset: carved_gourd_sitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted Indian classical carved gourd sitar with arched brass frets, dual tuning peg rows,
// optional upper tumba resonator, and switchable hardwood stage stand or velvet gaddi cushion.

export const meta = {
    id: 'carved_gourd_sitar',
    name: 'Carved Gourd Sitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'acoustic_prop'],
    sceneTags: ['sitar', 'instrument', 'music', 'stage', 'gourd', 'carved', 'wood', 'brass', 'vinyl_chibi'],
    region: ['south_asia', 'southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_teak', options: ['royal_teak', 'ebony_gold', 'saffron_sandal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.82, max: 1.04, step: 0.06 },
        hasUpperTumba: { type: 'boolean', group: 'structure', default: true },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concert Double-Gourd Sitar', values: { colorway: 'royal_teak', accentColor: '', neckLength: 0.92, hasUpperTumba: true, hasStageStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folk Single-Gourd Cushion', values: { colorway: 'saffron_sandal', accentColor: '', neckLength: 0.82, hasUpperTumba: false, hasStageStand: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Stage Masterpiece', values: { colorway: 'ebony_gold', accentColor: '#FFB84D', neckLength: 1.04, hasUpperTumba: true, hasStageStand: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Raga Night Recital', values: { colorway: 'royal_teak', accentColor: '#FF9E2C', neckLength: 0.96, hasUpperTumba: true, hasStageStand: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Soloist Floor Cushion', values: { colorway: 'ebony_gold', accentColor: '#00E5FF', neckLength: 0.90, hasUpperTumba: true, hasStageStand: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['tabla_drum_pair', 'carved_wooden_tanpura', 'brass_stage_lantern', 'velvet_raga_bolster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_teak', 'ebony_gold', 'saffron_sandal'], 'royal_teak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.82, 1.04, 0.92);
    const hasUpperTumba = options.hasUpperTumba !== undefined ? Boolean(options.hasUpperTumba) : true;
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, hasUpperTumba, hasStageStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_teak: {
            gourd: '#A8622E', neck: '#7A431D', stand: '#5C3419',
            ivory: '#F6E8CC', brass: '#D8A748', velvet: '#9E2638', glow: '#FF9E2C'
        },
        ebony_gold: {
            gourd: '#5A3122', neck: '#38211C', stand: '#2A1B18',
            ivory: '#F2E5C9', brass: '#E2B652', velvet: '#274C77', glow: '#FFB84D'
        },
        saffron_sandal: {
            gourd: '#C98236', neck: '#9A5A24', stand: '#6E401C',
            ivory: '#FFF3DC', brass: '#CFA044', velvet: '#B8333A', glow: '#FFBE4F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_teak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGourd: 0.175 * S,
        gourdScaleY: 1.06,
        gourdScaleZ: 0.72,
        tabliZ: 0.056 * S,
        rTabli: 0.162 * S,
        guluH: 0.105 * S,
        neckLen: neckLength * S,
        neckBaseW: 0.088 * S,
        neckTopW: 0.068 * S,
        neckDepth: 0.054 * S,
        rUpperTumba: 0.098 * S,
        standW: 0.42 * S,
        standD: 0.36 * S,
        standPlinthH: 0.044 * S,
        standYokeY: 0.72 * S,
        rCushion: 0.145 * S,
        cushionTubeR: 0.032 * S,
        sitarTiltX: hasStageStand ? -0.14 : -0.07,
        sitarBaseY: hasStageStand ? 0.275 * S : 0.215 * S,
        hasUpperTumba,
        hasStageStand
    });

    const matGourd = makeMat('mat_sitar_gourd', 'wood_natural', {
        color: pal.gourd, roughness: 0.66, metalness: 0.03, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matNeck = makeMat('mat_sitar_neck', 'primary_surface', {
        color: pal.neck, roughness: 0.72, metalness: 0.03, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matStand = makeMat('mat_sitar_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matIvory = makeMat('mat_sitar_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.40, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_sitar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_sitar_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_sitar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalTabliMat = makeCanvasDecal('decal_tabli_filigree', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F6E8CC';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D8A748';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.85, 0, Math.PI * 2);
        ctx.stroke();
        const petals = 16;
        for (let i = 0; i < petals; i++) {
            const ang = (i / petals) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = i % 2 === 0 ? 'rgba(246, 232, 204, 0.85)' : 'rgba(216, 167, 72, 0.78)';
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.62);
            ctx.quadraticCurveTo(rad * 0.075, -rad * 0.74, 0, -rad * 0.82);
            ctx.quadraticCurveTo(-rad * 0.075, -rad * 0.74, 0, -rad * 0.62);
            ctx.fill();
            ctx.restore();
        }
        ctx.strokeStyle = 'rgba(246, 232, 204, 0.65)';
        ctx.lineWidth = w * 0.008;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.56, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, clipCircle: true, roughness: 0.48, metalness: 0.12 });

    const decalMandalaMat = makeCanvasDecal('decal_gourd_mandala', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D8A748';
        ctx.lineWidth = w * 0.020;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = i % 2 === 0 ? '#F6E8CC' : '#D8A748';
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.22);
            ctx.quadraticCurveTo(rad * 0.14, -rad * 0.52, 0, -rad * 0.84);
            ctx.quadraticCurveTo(-rad * 0.14, -rad * 0.52, 0, -rad * 0.22);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#9E2638';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F6E8CC';
        ctx.lineWidth = w * 0.015;
        ctx.stroke();
    }, { size: 512, clipCircle: true, roughness: 0.52, metalness: 0.14 });

    const decalPlaqueMat = makeCanvasDecal('decal_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B1B12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D8A748';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F6E8CC';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONCERT SITAR', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#D8A748';
        ctx.font = '600 16px sans-serif';
        ctx.fillText('CARVED GOURD · STAGE EDITION', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_teak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sitar_gourd) matByName.mat_sitar_gourd.color.set(p.gourd);
        if (matByName.mat_sitar_neck) matByName.mat_sitar_neck.color.set(p.neck);
        if (matByName.mat_sitar_stand) matByName.mat_sitar_stand.color.set(p.stand);
        if (matByName.mat_sitar_ivory) matByName.mat_sitar_ivory.color.set(p.ivory);
        if (matByName.mat_sitar_brass) matByName.mat_sitar_brass.color.set(p.brass);
        if (matByName.mat_sitar_velvet) matByName.mat_sitar_velvet.color.set(p.velvet);
        if (matByName.mat_sitar_glow) {
            matByName.mat_sitar_glow.color.set(g);
            setDayEmissive(matByName.mat_sitar_glow, g, 0.18);
            setNightEmissive(matByName.mat_sitar_glow, g, 1.55);
        }
    });

    // ---- 1. Sitar Instrument Assembly ----
    const sitarGroup = markNamedPart(makeGroup('sitar_instrument_group'));
    sitarGroup.position.set(0, L.sitarBaseY, L.hasStageStand ? 0.02 * S : 0);
    sitarGroup.rotation.set(L.sitarTiltX, 0, 0);
    animGroup.add(sitarGroup);

    // Main carved gourd (tumba) watertight lathe
    const gourdPairs = [[0, -L.rGourd]];
    const gSteps = 12;
    for (let i = 1; i < gSteps; i++) {
        const t = i / gSteps;
        const ang = -Math.PI * 0.5 + t * Math.PI;
        const r = Math.cos(ang) * L.rGourd * (1.0 + 0.06 * Math.sin(t * Math.PI));
        const y = Math.sin(ang) * L.rGourd;
        gourdPairs.push([Math.max(0.004 * S, r), y]);
    }
    gourdPairs.push([0, L.rGourd]);
    const gourdGeo = makeLatheProfile(gourdPairs, lodSeg(22, 14), [1.0, L.gourdScaleY, L.gourdScaleZ]);
    const gourdMesh = markNamedPart(makeMesh('sitar_main_gourd', gourdGeo, matGourd));
    gourdMesh.position.set(0, 0, -0.028 * S);
    sitarGroup.add(gourdMesh);
    gourdGeo.dispose();

    // Sculpted gourd meridian relief ribs on the back (-Z) hemisphere
    const ribAnglesDeg = [-64, -32, 0, 32, 64];
    for (const [idx, deg] of ribAnglesDeg.entries()) {
        const az = (deg * Math.PI) / 180;
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const el = -1.18 + (k / 8) * 2.36;
            const cEl = Math.cos(el);
            const rx = Math.sin(az) * cEl * (L.rGourd * 1.01);
            const ry = Math.sin(el) * (L.rGourd * L.gourdScaleY * 1.01);
            const rz = -0.028 * S - Math.cos(az) * cEl * (L.rGourd * L.gourdScaleZ * 1.01);
            ribPts.push([rx, ry, rz]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.004 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.004 * S], 10, 6);
        const ribMesh = makeMesh(`sitar_gourd_rib_${idx + 1}`, ribGeo, matNeck);
        sitarGroup.add(ribMesh);
        ribGeo.dispose();
    }

    // Back-view carved lotus mandala decal on gourd rear
    mountSurfaceDecal('sitar_gourd_mandala_decal', gourdMesh, decalMandalaMat, [L.rGourd * 1.12, L.rGourd * 1.12], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: sitarGroup
    });

    // Bottom brass tailpiece boss & string anchor (langot)
    const bossGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.014 * S], [0.022 * S, 0.028 * S], [0, 0.032 * S]], 12);
    const tailBoss = makeMesh('sitar_gourd_tail_boss', bossGeo, matBrass);
    tailBoss.position.set(0, -L.rGourd * L.gourdScaleY - 0.010 * S, -0.022 * S);
    tailBoss.rotation.x = Math.PI;
    sitarGroup.add(tailBoss);
    bossGeo.dispose();

    // Front soundboard (tabli) with proud ivory binding rim
    const tabliGeo = makeLatheProfile([
        [0, 0], [L.rTabli, 0], [L.rTabli * 0.98, 0.016 * S], [L.rTabli * 0.65, 0.026 * S], [0, 0.030 * S]
    ], lodSeg(22, 14));
    const tabliMesh = markNamedPart(makeMesh('sitar_soundboard_tabli', tabliGeo, matGourd));
    tabliMesh.rotation.x = Math.PI * 0.5;
    tabliMesh.position.set(0, 0.006 * S, L.tabliZ);
    sitarGroup.add(tabliMesh);
    tabliGeo.dispose();

    const bindPts = [];
    const bindSegs = lodSeg(24, 14);
    for (let i = 0; i < bindSegs; i++) {
        const a = (i / bindSegs) * Math.PI * 2;
        bindPts.push([Math.cos(a) * (L.rTabli * 0.995), 0.006 * S + Math.sin(a) * (L.rTabli * 0.995), L.tabliZ + 0.012 * S]);
    }
    const bindGeo = makeTaperedTube(bindPts, 0.009 * S, bindSegs, 6, { closed: true });
    const bindMesh = makeMesh('sitar_tabli_binding', bindGeo, matIvory);
    sitarGroup.add(bindMesh);
    bindGeo.dispose();

    mountSurfaceDecal('sitar_tabli_filigree_decal', tabliMesh, decalTabliMat, [L.rTabli * 1.72, L.rTabli * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: sitarGroup
    });

    // Carved neck collar (gulu) bridging gourd to dand
    const guluBotY = L.rGourd * L.gourdScaleY * 0.80;
    const guluTopY = guluBotY + L.guluH;
    const guluMesh = markNamedPart(makeMesh('sitar_gulu_collar', makeRoundedBox(
        L.neckBaseW * 1.56, L.guluH + 0.03 * S, L.neckDepth * 1.65, 0.018 * S, 2, 2.35, 0.64
    ), matNeck));
    guluMesh.position.set(0, guluBotY + L.guluH * 0.45, 0.006 * S);
    sitarGroup.add(guluMesh);

    const guluTrimBot = makeMesh('sitar_gulu_trim_bot', makeRoundedBox(
        L.neckBaseW * 1.50, 0.016 * S, L.neckDepth * 1.68, 0.006 * S, 1, 2.4
    ), matIvory);
    guluTrimBot.position.set(0, guluBotY + 0.018 * S, 0.008 * S);
    const guluTrimTop = makeMesh('sitar_gulu_trim_top', makeRoundedBox(
        L.neckBaseW * 1.12, 0.016 * S, L.neckDepth * 1.24, 0.006 * S, 1, 2.4
    ), matBrass);
    guluTrimTop.position.set(0, guluTopY - 0.004 * S, 0.010 * S);
    sitarGroup.add(guluTrimBot, guluTrimTop);

    // Localized inlaid lotus medallion gem on gulu front
    const gemBezel = makeMesh('sitar_gulu_gem_bezel', makeRoundedBox(0.032 * S, 0.032 * S, 0.014 * S, 0.007 * S, 1, 2.4), matBrass);
    gemBezel.position.set(0, guluBotY + L.guluH * 0.48, L.neckDepth * 0.82);
    gemBezel.rotation.z = Math.PI * 0.25;
    const gemCore = makeMesh('sitar_gulu_gem_core', new THREE.OctahedronGeometry(0.012 * S, 0), matGlow, false);
    gemCore.position.set(0, guluBotY + L.guluH * 0.48, L.neckDepth * 0.89);
    gemCore.scale.set(0.95, 1.15, 0.55);
    sitarGroup.add(gemBezel, gemCore);

    // Hollow tapered neck (dand) via D-section loft
    const neckStartY = guluTopY - 0.015 * S;
    const neckEndY = neckStartY + L.neckLen;
    const neckFrontZ = 0.032 * S;
    const neckGeo = makeLoftSurface(
        [[0, neckStartY, neckFrontZ - L.neckDepth * 0.5], [0, neckStartY + L.neckLen * 0.5, neckFrontZ - L.neckDepth * 0.48], [0, neckEndY, neckFrontZ - L.neckDepth * 0.44]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: L.neckDepth * 0.92, scaleY: L.neckBaseW * 0.52 },
            { t: 0.55, profile: 'd_trim', scaleX: L.neckDepth * 0.84, scaleY: (L.neckBaseW + L.neckTopW) * 0.25 },
            { t: 1.0, profile: 'd_trim', scaleX: L.neckDepth * 0.76, scaleY: L.neckTopW * 0.50 }
        ],
        { tubularSeg: 12, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
    );
    const neckMesh = markNamedPart(makeMesh('sitar_neck_dand', neckGeo, matNeck));
    sitarGroup.add(neckMesh);
    neckGeo.dispose();

    // Ivory side bindings (+Z edges) and carved rear spine inlay (-Z)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const avgW = (L.neckBaseW + L.neckTopW) * 0.25;
        const bindRail = makeMesh(`sitar_neck_binding_${tag}`, makeRoundedBox(
            0.009 * S, L.neckLen * 0.98, 0.010 * S, 0.003 * S, 1, 2.5
        ), matIvory);
        bindRail.position.set(sgn * (avgW - 0.002 * S), neckStartY + L.neckLen * 0.5, neckFrontZ + 0.002 * S);
        bindRail.rotation.z = sgn * Math.atan2((L.neckBaseW - L.neckTopW) * 0.5, L.neckLen);
        sitarGroup.add(bindRail);
    }
    const rearInlay = makeMesh('sitar_neck_spine_inlay', makeRoundedBox(
        0.014 * S, L.neckLen * 0.86, 0.008 * S, 0.003 * S, 1, 2.5
    ), matIvory);
    rearInlay.position.set(0, neckStartY + L.neckLen * 0.48, neckFrontZ - L.neckDepth * 0.88);
    sitarGroup.add(rearInlay);

    // Curved carved scroll headstock finial
    const scrollPts = [
        [-0.022 * S, 0], [0.022 * S, 0], [0.026 * S, 0.048 * S],
        [0.016 * S, 0.095 * S], [-0.010 * S, 0.120 * S], [-0.036 * S, 0.112 * S],
        [-0.044 * S, 0.088 * S], [-0.028 * S, 0.070 * S], [-0.012 * S, 0.076 * S],
        [-0.018 * S, 0.046 * S]
    ];
    const scrollGeo = makeBeveledExtrude(scrollPts, L.neckTopW * 0.78, 0.008 * S, { axis: 'x', bevelSegments: 2 });
    const scrollMesh = markNamedPart(makeMesh('sitar_headstock_scroll', bakeConvexEdgeHighlight(scrollGeo, 0.14), matNeck));
    scrollMesh.position.set(0, neckEndY - 0.014 * S, neckFrontZ - L.neckDepth * 0.36);
    sitarGroup.add(scrollMesh);
    scrollGeo.dispose();

    const finialGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.006 * S], [0.016 * S, 0.022 * S], [0.006 * S, 0.036 * S], [0, 0.042 * S]], 10);
    const finialMesh = makeMesh('sitar_headstock_finial', finialGeo, matBrass);
    finialMesh.position.set(0, neckEndY + 0.096 * S, neckFrontZ - L.neckDepth * 0.36 - 0.028 * S);
    finialMesh.rotation.x = -0.35;
    sitarGroup.add(finialMesh);
    finialGeo.dispose();

    // Top nut (ati) & secondary guide nut
    const nutY = neckEndY - 0.032 * S;
    const nutMesh = makeMesh('sitar_nut_ati', makeRoundedBox(L.neckTopW * 0.96, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matIvory);
    nutMesh.position.set(0, nutY, neckFrontZ + 0.008 * S);
    sitarGroup.add(nutMesh);

    // 14 iconic curved brass frets (parda) spaced harmonically up the neck
    const fretCount = 14;
    const fretStartY = neckStartY + 0.055 * S;
    const fretSpan = (nutY - 0.095 * S) - fretStartY;
    for (let i = 0; i < fretCount; i++) {
        const u = i / (fretCount - 1);
        const yFret = fretStartY + Math.pow(u, 0.88) * fretSpan;
        const wAtY = (L.neckBaseW + (L.neckTopW - L.neckBaseW) * u) * 0.54;
        const archZ = neckFrontZ + 0.016 * S;
        const fretPts = [
            [-wAtY, yFret, neckFrontZ - 0.004 * S],
            [-wAtY * 0.58, yFret, archZ],
            [0, yFret, archZ + 0.005 * S],
            [wAtY * 0.58, yFret, archZ],
            [wAtY, yFret, neckFrontZ - 0.004 * S]
        ];
        const fretGeo = makeTaperedTube(fretPts, 0.0042 * S, 6, 5);
        const fretMesh = makeMesh(`sitar_fret_${i + 1}`, fretGeo, matBrass);
        sitarGroup.add(fretMesh);
        fretGeo.dispose();
    }

    // Main tuning pegs (bara khunti) — 6 sculpted pegs near the top of the neck
    const mainPegGeo = makeLatheProfile([
        [0, 0], [0.006 * S, 0.002 * S], [0.008 * S, 0.058 * S],
        [0.015 * S, 0.072 * S], [0.018 * S, 0.095 * S], [0.012 * S, 0.114 * S],
        [0.005 * S, 0.122 * S], [0, 0.124 * S]
    ], 8);
    const pegCollarGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0, 0.010 * S]], 8);
    const mainPegSpecs = [
        { side: 1, yOff: -0.06, zOff: -0.008, tilt: 0.08 },
        { side: 1, yOff: -0.125, zOff: -0.012, tilt: -0.04 },
        { side: 1, yOff: -0.19, zOff: -0.008, tilt: 0.05 },
        { side: -1, yOff: -0.08, zOff: -0.010, tilt: -0.06 },
        { side: -1, yOff: -0.155, zOff: -0.012, tilt: 0.04 },
        { side: -1, yOff: -0.23, zOff: -0.008, tilt: -0.05 }
    ];
    for (const [idx, sp] of mainPegSpecs.entries()) {
        const py = neckEndY + sp.yOff * S;
        const px = sp.side * (L.neckTopW * 0.44);
        const pz = neckFrontZ - L.neckDepth * 0.40 + sp.zOff * S;
        const peg = markNamedPart(makeMesh(`sitar_main_peg_${idx + 1}`, mainPegGeo, matNeck));
        peg.position.set(px - sp.side * 0.014 * S, py, pz);
        peg.rotation.set(0, sp.tilt + (rand() - 0.5) * 0.06, -sp.side * Math.PI * 0.5);
        const collar = makeMesh(`sitar_main_peg_collar_${idx + 1}`, pegCollarGeo, matBrass);
        collar.position.set(px, py, pz);
        collar.rotation.z = -sp.side * Math.PI * 0.5;
        sitarGroup.add(peg, collar);
    }
    mainPegGeo.dispose();
    pegCollarGeo.dispose();

    // Sympathetic tuning pegs (taraf khunti) — 8 smaller ivory-tipped pegs on right (-X) side
    const smallPegGeo = makeLatheProfile([
        [0, 0], [0.004 * S, 0.002 * S], [0.005 * S, 0.036 * S],
        [0.010 * S, 0.048 * S], [0.008 * S, 0.060 * S], [0, 0.064 * S]
    ], 6);
    for (let i = 0; i < 8; i++) {
        const u = i / 7;
        const py = neckStartY + L.neckLen * (0.20 + u * 0.48);
        const wHalf = (L.neckBaseW + (L.neckTopW - L.neckBaseW) * (0.20 + u * 0.48)) * 0.46;
        const sPeg = makeMesh(`sitar_taraf_peg_${i + 1}`, smallPegGeo, matIvory);
        sPeg.position.set(-wHalf + 0.012 * S, py, neckFrontZ - 0.012 * S);
        sPeg.rotation.set(0, -0.18 + (rand() - 0.5) * 0.05, Math.PI * 0.5);
        sitarGroup.add(sPeg);
    }
    smallPegGeo.dispose();

    // Main bridge (bada jawari), sympathetic bridge (chota jawari), & tailpiece (langot)
    const bridgeY = -0.025 * S;
    const bridgeZ = L.tabliZ + 0.032 * S;
    const mainBridge = markNamedPart(makeMesh('sitar_main_bridge', bakeConvexEdgeHighlight(
        makeRoundedBox(0.068 * S, 0.026 * S, 0.034 * S, 0.005 * S, 2, 2.5)
    ), matIvory));
    mainBridge.position.set(0, bridgeY, bridgeZ);
    const chotaBridge = makeMesh('sitar_chota_bridge', makeRoundedBox(
        0.044 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.5
    ), matIvory);
    chotaBridge.position.set(-0.006 * S, bridgeY + 0.046 * S, bridgeZ - 0.004 * S);
    const langot = makeMesh('sitar_tailpiece_langot', makeRoundedBox(
        0.046 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5
    ), matBrass);
    langot.position.set(0, -L.rTabli * 0.86, L.tabliZ + 0.018 * S);
    sitarGroup.add(mainBridge, chotaBridge, langot);

    // 5 taut brushed-brass/steel playing strings from langot -> bridge -> nut
    const stringSpread = 0.036 * S;
    for (let i = 0; i < 5; i++) {
        const f = i / 4 - 0.5;
        const xBridge = f * stringSpread;
        const xNut = f * (L.neckTopW * 0.56);
        const pTail = [xBridge * 0.72, -L.rTabli * 0.85, L.tabliZ + 0.024 * S];
        const pBridge = [xBridge, bridgeY, bridgeZ + 0.016 * S];
        const pNut = [xNut, nutY, neckFrontZ + 0.018 * S];
        makeStrutBetween(`sitar_string_low_${i + 1}`, pTail, pBridge, 0.0018 * S, matBrass, { parent: sitarGroup, embed: 0.004 * S, radialSeg: 5 });
        makeStrutBetween(`sitar_string_main_${i + 1}`, pBridge, pNut, 0.0018 * S, matBrass, { parent: sitarGroup, embed: 0.004 * S, radialSeg: 5 });
    }

    // ---- 2. Structural Option A: Upper Resonator Gourd (Tumba) ----
    if (L.hasUpperTumba) {
        const uY = neckEndY - 0.175 * S;
        const uNeckBackZ = neckFrontZ - L.neckDepth * 0.76;
        const uStemZ = uNeckBackZ - 0.042 * S;
        makeStrutBetween('sitar_upper_tumba_stem', [0, uY, uNeckBackZ + 0.015 * S], [0, uY - 0.012 * S, uStemZ - 0.025 * S], [0.016 * S, 0.022 * S], matBrass, { parent: sitarGroup, embed: 0.010 * S });

        const uPairs = [[0, -L.rUpperTumba]];
        for (let i = 1; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i / 10) * Math.PI;
            uPairs.push([Math.max(0.004 * S, Math.cos(ang) * L.rUpperTumba), Math.sin(ang) * L.rUpperTumba]);
        }
        uPairs.push([0, L.rUpperTumba]);
        const uGeo = makeLatheProfile(uPairs, lodSeg(16, 10), [1.0, 0.96, 1.0]);
        const uTumba = markNamedPart(makeMesh('sitar_upper_tumba', uGeo, matGourd));
        uTumba.position.set(0, uY - 0.022 * S, uStemZ - L.rUpperTumba * 0.92);
        sitarGroup.add(uTumba);
        uGeo.dispose();

        const uCapGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.020 * S, 0.014 * S], [0, 0.022 * S]], 10);
        const uCap = makeMesh('sitar_upper_tumba_cap', uCapGeo, matBrass);
        uCap.position.set(0, uY - 0.022 * S, uStemZ - L.rUpperTumba * 1.90);
        uCap.rotation.x = -Math.PI * 0.5;
        sitarGroup.add(uCap);
        uCapGeo.dispose();
    }

    // ---- 3. Structural Option B: Carved Hardwood Stage Stand vs. Velvet Gaddi Cushion ----
    const standGroup = markNamedPart(makeGroup('sitar_support_base'));
    animGroup.add(standGroup);

    if (L.hasStageStand) {
        const plinth = markNamedPart(makeMesh('stand_plinth_base', bakeConvexEdgeHighlight(
            makeRoundedBox(L.standW, L.standPlinthH, L.standD, 0.012 * S, 2, 2.45)
        ), matStand));
        plinth.position.set(0, L.standPlinthH * 0.5 + 0.022 * S, -0.02 * S);
        standGroup.add(plinth);

        const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.standW * 0.42), 0, -0.02 * S + sz * (L.standD * 0.40));
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Twin A-frame uprights converging toward the velvet neck yoke
        const yokeZ = -0.145 * S;
        const plinthTopY = L.standPlinthH + 0.020 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.standW * 0.34);
            const tx = sgn * 0.056 * S;
            makeStrutBetween(`stand_upright_${tag}`, [bx, plinthTopY, -0.13 * S], [tx, L.standYokeY, yokeZ], [0.018 * S, 0.014 * S], matStand, { parent: standGroup, embed: 0.016 * S });
            makeStrutBetween(`stand_front_brace_${tag}`, [bx, plinthTopY, 0.09 * S], [sgn * 0.145 * S, 0.195 * S, 0.02 * S], 0.015 * S, matStand, { parent: standGroup, embed: 0.014 * S });
            makeStrutBetween(`stand_cradle_arm_${tag}`, [sgn * 0.145 * S, 0.195 * S, 0.02 * S], [bx * 0.85, 0.24 * S, -0.12 * S], 0.014 * S, matStand, { parent: standGroup, embed: 0.014 * S });

            const cradlePad = makeMesh(`stand_velvet_pad_${tag}`, makeRoundedBox(
                0.044 * S, 0.036 * S, 0.155 * S, 0.012 * S, 2, 2.2
            ), matVelvet);
            cradlePad.position.set(sgn * 0.138 * S, 0.205 * S, -0.01 * S);
            cradlePad.rotation.set(0.12, sgn * 0.18, -sgn * 0.36);
            standGroup.add(cradlePad);
        }

        // Crossbar & velvet neck cradle yoke
        makeStrutBetween('stand_mid_crossbar', [-L.standW * 0.24, 0.38 * S, -0.135 * S], [L.standW * 0.24, 0.38 * S, -0.135 * S], 0.013 * S, matBrass, { parent: standGroup, embed: 0.014 * S });
        const yokeBack = makeMesh('stand_neck_yoke', makeRoundedBox(0.145 * S, 0.042 * S, 0.046 * S, 0.012 * S, 2, 2.3), matVelvet);
        yokeBack.position.set(0, L.standYokeY, yokeZ + 0.012 * S);
        standGroup.add(yokeBack);
        for (const sgn of [-1, 1]) {
            const horn = makeMesh(`stand_yoke_horn_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.042 * S, 0.068 * S, 0.008 * S, 1, 2.3), matVelvet);
            horn.position.set(sgn * 0.056 * S, L.standYokeY, yokeZ + 0.044 * S);
            standGroup.add(horn);
        }

        // Front brass plaque mounted cleanly on plinth +Z face
        const plaqueFrame = makeMesh('stand_plaque_frame', makeRoundedBox(0.155 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
        mountOnBounds(plaqueFrame, plinth, '+z', 0.002 * S, [0, 0, 0], standGroup);
        mountSurfaceDecal('stand_plaque_decal', plaqueFrame, decalPlaqueMat, [0.142 * S, 0.030 * S], {
            face: '+z', surfaceOffset: 0.004 * S, parent: standGroup
        });

        // Compact brass stage uplight pod illuminating the carved gourd
        const lightHousing = makeMesh('stand_uplight_housing', makeRoundedBox(0.068 * S, 0.026 * S, 0.048 * S, 0.008 * S, 2, 2.4), matBrass);
        lightHousing.position.set(0, plinthTopY + 0.010 * S, 0.105 * S);
        lightHousing.rotation.x = -0.35;
        const lightLens = makeMesh('stand_uplight_lens', makeRoundedBox(0.052 * S, 0.010 * S, 0.032 * S, 0.004 * S, 1, 2.4), matGlow, false);
        lightLens.position.set(0, plinthTopY + 0.021 * S, 0.100 * S);
        lightLens.rotation.x = -0.35;
        standGroup.add(lightHousing, lightLens);
    } else {
        // Traditional circular embroidered velvet floor cushion ring (gaddi)
        const ringPts = [];
        const rSegs = lodSeg(20, 12);
        for (let i = 0; i < rSegs; i++) {
            const a = (i / rSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rCushion, L.cushionTubeR, Math.sin(a) * L.rCushion - 0.02 * S]);
        }
        const ringGeo = makeTaperedTube(ringPts, L.cushionTubeR, rSegs, 10, { closed: true });
        const ringMesh = markNamedPart(makeMesh('cushion_velvet_ring', ringGeo, matVelvet));
        standGroup.add(ringMesh);
        ringGeo.dispose();

        const padCore = makeMesh('cushion_inner_pad', makeLatheProfile([
            [0, 0], [L.rCushion * 0.92, 0], [L.rCushion * 0.90, 0.034 * S], [0, 0.026 * S]
        ], 14), matStand);
        padCore.position.set(0, 0, -0.02 * S);
        standGroup.add(padCore);

        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const tassel = makeMesh(`cushion_brass_tassel_${i + 1}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
            tassel.position.set(Math.cos(a) * (L.rCushion + L.cushionTubeR * 0.88), L.cushionTubeR * 0.72, Math.sin(a) * (L.rCushion + L.cushionTubeR * 0.88) - 0.02 * S);
            standGroup.add(tassel);
        }
    }

    // ---- 4. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.standD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('slot_1', sitarGroup, [0, bridgeY + 0.02 * S, bridgeZ + 0.03 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(sitarGroup, { name: 'col_sitar_body', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(standGroup, { name: 'col_sitar_support', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}