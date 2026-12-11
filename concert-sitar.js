// Asset: concert_sitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Classical Indian concert sitar with gourd tumba, arched brass frets, asymmetric khunti pegs, and stage stand.

export const meta = {
    id: 'concert_sitar',
    name: 'Concert Sitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'surface_placement'],
    sceneTags: ['sitar', 'instrument', 'music', 'stage', 'classical', 'wood', 'brass', 'vinyl_chibi'],
    region: ['south_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_teak', options: ['royal_teak', 'ebony_ivory', 'saffron_lotus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasUpperTumba: { type: 'boolean', group: 'structure', default: true },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Teak Concert',
            values: { colorway: 'royal_teak', accentColor: '', neckLength: 1.0, hasUpperTumba: true, hasStageStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floor Cushion Compact',
            values: { colorway: 'saffron_lotus', accentColor: '', neckLength: 0.85, hasUpperTumba: false, hasStageStand: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Ebony Maestro',
            values: { colorway: 'ebony_ivory', accentColor: '', neckLength: 1.15, hasUpperTumba: true, hasStageStand: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Stage Spotlight Night',
            values: { colorway: 'royal_teak', accentColor: '#FF9E2C', neckLength: 1.05, hasUpperTumba: true, hasStageStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vilayat Single-Tumba',
            values: { colorway: 'ebony_ivory', accentColor: '#00E5FF', neckLength: 0.95, hasUpperTumba: false, hasStageStand: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tabla_drum_pair', 'concert_tanpura', 'stage_monitor_wedge', 'artisan_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_teak', 'ebony_ivory', 'saffron_lotus'], 'royal_teak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.85, 1.15, 1.0);
    const hasUpperTumba = options.hasUpperTumba !== undefined ? Boolean(options.hasUpperTumba) : true;
    const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, hasUpperTumba, hasStageStand, nightMode, scale: S });

    inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_teak: {
            woodMain: '#8A4B24', woodDark: '#4D2814', tabli: '#C98A4B',
            ivory: '#F5EBD6', brass: '#D6A447', velvet: '#8C2332',
            cord: '#6B1C28', glow: '#FF9E2C'
        },
        ebony_ivory: {
            woodMain: '#2C2624', woodDark: '#1D1918', tabli: '#B98E5C',
            ivory: '#FAF3E3', brass: '#E0B85A', velvet: '#223A5E',
            cord: '#1E2C42', glow: '#FFD07A'
        },
        saffron_lotus: {
            woodMain: '#A85820', woodDark: '#5C2C12', tabli: '#DFAA66',
            ivory: '#FFF6E5', brass: '#D89E38', velvet: '#2E6F40',
            cord: '#7A281E', glow: '#FF8A3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_teak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rTumba: 0.165 * S,
        tumbaBackD: 0.215 * S,
        tabliFrontZ: 0.030 * S,
        neckLen: 0.80 * neckLength * S,
        neckBaseY: 0.138 * S,
        neckHalfWBot: 0.044 * S,
        neckHalfWTop: 0.036 * S,
        neckDepthBot: 0.042 * S,
        neckDepthTop: 0.034 * S,
        rUpperTumba: 0.086 * S,
        rPegHead: 0.017 * S,
        rTarabHead: 0.0095 * S,
        rString: 0.0015 * S,
        rTarabString: 0.0010 * S,
        standPlinthW: 0.42 * S,
        standPlinthD: 0.36 * S,
        standPlinthH: 0.036 * S,
        standCradleY: 0.13 * S,
        gaddiH: 0.072 * S,
        hasUpperTumba,
        hasStageStand
    });

    const matWoodMain = makeMat('mat_sitar_wood', 'wood_natural', {
        color: pal.woodMain, roughness: 0.44, metalness: 0.04, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_sitar_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matTabli = makeMat('mat_sitar_tabli', 'primary_surface', {
        color: pal.tabli, roughness: 0.62, metalness: 0.02, microKind: 'wood'
    });
    const matIvory = makeMat('mat_sitar_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_sitar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_sitar_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_sitar_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.01, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_sitar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBackLotus = makeCanvasDecal('decal_sitar_back_lotus', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ivory;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = i % 2 === 0 ? pal.ivory : pal.brass;
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.18);
            ctx.quadraticCurveTo(r * 0.14, -r * 0.50, 0, -r * 0.78);
            ctx.quadraticCurveTo(-r * 0.14, -r * 0.50, 0, -r * 0.18);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.ivory;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15 });

    const decalPlaque = makeCanvasDecal('decal_sitar_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B1F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5EBD6';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONCERT SITAR', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = pal.brass;
        ctx.font = '600 24px Georgia, serif';
        ctx.fillText('KHARAJ-PANCHAM', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 160, transparent: false, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_teak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sitar_wood) matByName.mat_sitar_wood.color.set(p.woodMain);
        if (matByName.mat_sitar_wood_dark) matByName.mat_sitar_wood_dark.color.set(p.woodDark);
        if (matByName.mat_sitar_tabli) matByName.mat_sitar_tabli.color.set(p.tabli);
        if (matByName.mat_sitar_ivory) matByName.mat_sitar_ivory.color.set(p.ivory);
        if (matByName.mat_sitar_brass) matByName.mat_sitar_brass.color.set(p.brass);
        if (matByName.mat_sitar_velvet) matByName.mat_sitar_velvet.color.set(p.velvet);
        if (matByName.mat_sitar_cord) matByName.mat_sitar_cord.color.set(p.cord);
        if (matByName.mat_sitar_glow) {
            matByName.mat_sitar_glow.color.set(g);
            setDayEmissive(matByName.mat_sitar_glow, g, 0.20);
            setNightEmissive(matByName.mat_sitar_glow, g, 1.45);
        }
    });

    // ---- Instrument Local Assembly (centered at main tumba center) ----
    const sitarGroup = makeGroup('sitar_instrument_group');
    const tumbaCenterY = hasStageStand ? (L.standCradleY + L.rTumba * 0.90) : (L.gaddiH + L.rTumba * 0.78);
    const tiltRad = hasStageStand ? -0.105 : -0.045;
    sitarGroup.position.set(0, tumbaCenterY, hasStageStand ? 0.015 * S : 0.0);
    sitarGroup.rotation.set(tiltRad, 0, 0);
    animGroup.add(sitarGroup);

    // 1. Main Resonator Gourd (Tumba) + Soundboard (Tabli)
    const tumbaBackGeo = makeLatheProfile([
        [0, 0],
        [L.rTumba * 0.95, 0.002 * S],
        [L.rTumba * 1.03, 0.052 * S],
        [L.rTumba * 0.97, 0.112 * S],
        [L.rTumba * 0.78, 0.164 * S],
        [L.rTumba * 0.45, 0.198 * S],
        [0, L.tumbaBackD]
    ], 18);
    const tumbaMesh = markNamedPart(makeMesh('sitar_tumba_gourd', tumbaBackGeo, matWoodMain));
    tumbaMesh.rotation.x = -Math.PI * 0.5;
    sitarGroup.add(tumbaMesh);
    tumbaBackGeo.dispose();

    const tabliGeo = makeLatheProfile([
        [0, 0],
        [L.rTumba * 0.93, 0.002 * S],
        [L.rTumba * 0.84, 0.015 * S],
        [L.rTumba * 0.52, 0.025 * S],
        [0, L.tabliFrontZ]
    ], 18);
    const tabliMesh = markNamedPart(makeMesh('sitar_tabli_soundboard', tabliGeo, matTabli));
    tabliMesh.rotation.x = Math.PI * 0.5;
    sitarGroup.add(tabliMesh);
    tabliGeo.dispose();

    const purflingRing = markNamedPart(makeMesh('sitar_purfling_rim', new THREE.TorusGeometry(L.rTumba * 0.945, 0.010 * S, 8, 22), matIvory));
    purflingRing.position.set(0, 0, 0.004 * S);
    sitarGroup.add(purflingRing);

    const innerTrimRing = makeMesh('sitar_tabli_trim_ring', new THREE.TorusGeometry(L.rTumba * 0.86, 0.0045 * S, 6, 20), matWoodDark);
    innerTrimRing.position.set(0, 0, 0.014 * S);
    sitarGroup.add(innerTrimRing);

    // Sculpted gourd ribs along the bulbous back tumba for rich 360-degree silhouette
    const ribCount = 10;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2 + 0.15;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const ribPts = [
            [ca * L.rTumba * 0.96, sa * L.rTumba * 0.96, -0.005 * S],
            [ca * L.rTumba * 1.03, sa * L.rTumba * 1.03, -0.056 * S],
            [ca * L.rTumba * 0.95, sa * L.rTumba * 0.95, -0.118 * S],
            [ca * L.rTumba * 0.72, sa * L.rTumba * 0.72, -0.170 * S],
            [ca * L.rTumba * 0.34, sa * L.rTumba * 0.34, -0.202 * S]
        ];
        const ribMesh = makeMesh(`sitar_tumba_rib_${i}`, makeTaperedTube(ribPts, [0.005 * S, 0.0075 * S, 0.0065 * S, 0.005 * S, 0.003 * S], 8, 6), matWoodDark);
        sitarGroup.add(ribMesh);
    }

    // Back lotus inlay medallion on unobstructed -Z gourd pole
    mountSurfaceDecal('sitar_back_lotus_decal', tumbaMesh, decalBackLotus, [L.rTumba * 0.78, L.rTumba * 0.78], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: sitarGroup
    });

    // 2. Neck Joint (Gulu) & Flared Carved Leaf Collar
    const guluGeo = makeLatheProfile([
        [0, 0],
        [0.066 * S, 0.004 * S],
        [0.058 * S, 0.040 * S],
        [0.048 * S, 0.088 * S],
        [0.043 * S, 0.125 * S],
        [0, 0.128 * S]
    ], 14);
    const guluMesh = markNamedPart(makeMesh('sitar_gulu_collar', guluGeo, matWoodDark));
    guluMesh.position.set(0, L.neckBaseY - 0.032 * S, -0.012 * S);
    sitarGroup.add(guluMesh);
    guluGeo.dispose();

    const guluBand = makeMesh('sitar_gulu_ivory_band', new THREE.TorusGeometry(0.050 * S, 0.0055 * S, 6, 16), matIvory);
    guluBand.rotation.x = Math.PI * 0.5;
    guluBand.position.set(0, L.neckBaseY + 0.052 * S, -0.012 * S);
    sitarGroup.add(guluBand);

    // 3. Long Hollow D-Profile Neck (Dand)
    const neckStartY = L.neckBaseY + 0.068 * S;
    const neckTopY = neckStartY + L.neckLen;
    const dProfile = [
        [-0.30, -1.00], [-0.30, 1.00],
        [0.05, 0.98], [0.45, 0.85], [0.80, 0.56], [1.00, 0.20],
        [1.00, -0.20], [0.80, -0.56], [0.45, -0.85], [0.05, -0.98]
    ];
    const neckGeo = makeLoftSurface(
        [[0, neckStartY, 0], [0, neckStartY + L.neckLen * 0.5, 0], [0, neckTopY, 0]],
        [
            { t: 0.0, profile: dProfile, scaleX: L.neckDepthBot, scaleY: L.neckHalfWBot },
            { t: 0.55, profile: dProfile, scaleX: (L.neckDepthBot + L.neckDepthTop) * 0.5, scaleY: (L.neckHalfWBot + L.neckHalfWTop) * 0.5 },
            { t: 1.0, profile: dProfile, scaleX: L.neckDepthTop, scaleY: L.neckHalfWTop }
        ],
        { tubularSeg: 12, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
    );
    const neckMesh = markNamedPart(makeMesh('sitar_dand_neck', neckGeo, matWoodMain));
    sitarGroup.add(neckMesh);

    const neckFrontZAt = (u) => 0.30 * (L.neckDepthBot + (L.neckDepthTop - L.neckDepthBot) * u);
    const neckHalfWAt = (u) => L.neckHalfWBot + (L.neckHalfWTop - L.neckHalfWBot) * u;
    const neckBackZAt = (u) => -(L.neckDepthBot + (L.neckDepthTop - L.neckDepthBot) * u);

    // Ivory side bindings along fingerboard edges + rear wooden spine stripe
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `sitar_neck_binding_${tag}`,
            [sgn * (L.neckHalfWBot + 0.001 * S), neckStartY + 0.01 * S, neckFrontZAt(0) - 0.002 * S],
            [sgn * (L.neckHalfWTop + 0.001 * S), neckTopY - 0.01 * S, neckFrontZAt(1) - 0.002 * S],
            0.0038 * S, matIvory, { parent: sitarGroup, radialSeg: 6, embed: 0.004 * S }
        );
    }
    makeStrutBetween(
        'sitar_neck_back_inlay',
        [0, neckStartY + 0.02 * S, neckBackZAt(0) + 0.002 * S],
        [0, neckTopY - 0.02 * S, neckBackZAt(1) + 0.002 * S],
        0.0052 * S, matIvory, { parent: sitarGroup, radialSeg: 6, embed: 0.004 * S }
    );

    // 4. Arched Brass Frets (Parda) + Silk Tying Cords
    const fretCount = 14;
    const fretStartU = 0.08;
    const fretEndU = 0.78;
    for (let i = 0; i < fretCount; i++) {
        const frac = i / (fretCount - 1);
        const u = fretStartU + (fretEndU - fretStartU) * Math.pow(frac, 0.84);
        const fy = neckStartY + L.neckLen * u;
        const hw = neckHalfWAt(u);
        const fz = neckFrontZAt(u);
        const bz = neckBackZAt(u);
        const archPts = [
            [-hw * 1.06, fy, fz - 0.004 * S],
            [-hw * 0.65, fy, fz + 0.012 * S],
            [0, fy, fz + 0.018 * S],
            [hw * 0.65, fy, fz + 0.012 * S],
            [hw * 1.06, fy, fz - 0.004 * S]
        ];
        const fretMesh = makeMesh(`sitar_fret_${i}`, makeTaperedTube(archPts, 0.0032 * S, 6, 6), matBrass);
        sitarGroup.add(fretMesh);

        const cordPts = [
            [-hw * 1.04, fy, fz - 0.005 * S],
            [-hw * 0.85, fy, bz * 0.65],
            [0, fy, bz - 0.003 * S],
            [hw * 0.85, fy, bz * 0.65],
            [hw * 1.04, fy, fz - 0.005 * S]
        ];
        const cordMesh = makeMesh(`sitar_fret_cord_${i}`, makeTaperedTube(cordPts, 0.0024 * S, 6, 5), matCord, false);
        sitarGroup.add(cordMesh);
    }

    // 5. Bridges (Jawari, Tarab Jawari), Nut (Ati), and Tailpiece (Langot)
    const jawariY = -0.022 * S;
    const jawariTopZ = L.tabliFrontZ + 0.026 * S;
    const jawariTop = markNamedPart(makeMesh('sitar_jawari_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.5)), matIvory));
    jawariTop.position.set(0, jawariY, jawariTopZ - 0.004 * S);
    sitarGroup.add(jawariTop);
    for (const sgn of [-1, 1]) {
        const foot = makeMesh(`sitar_jawari_foot_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.016 * S, 0.026 * S, 0.003 * S, 1, 2.5), matIvory);
        foot.position.set(sgn * 0.024 * S, jawariY, L.tabliFrontZ + 0.008 * S);
        sitarGroup.add(foot);
    }

    const tarabBridgeY = -0.066 * S;
    const tarabBridgeZ = L.tabliFrontZ + 0.012 * S;
    const tarabBridge = makeMesh('sitar_tarab_bridge', makeRoundedBox(0.048 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matIvory);
    tarabBridge.position.set(-0.008 * S, tarabBridgeY, tarabBridgeZ);
    sitarGroup.add(tarabBridge);

    const langotY = -L.rTumba * 0.87;
    const langotMesh = markNamedPart(makeMesh('sitar_langot_tailpiece', makeRoundedBox(0.036 * S, 0.026 * S, 0.022 * S, 0.005 * S, 2, 2.5), matIvory));
    langotMesh.position.set(0, langotY, 0.014 * S);
    sitarGroup.add(langotMesh);

    const nutU = 0.83;
    const nutY = neckStartY + L.neckLen * nutU;
    const nutZ = neckFrontZAt(nutU) + 0.010 * S;
    const nutMesh = markNamedPart(makeMesh('sitar_ati_nut', makeRoundedBox(neckHalfWAt(nutU) * 1.92, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.5), matIvory));
    nutMesh.position.set(0, nutY, nutZ);
    sitarGroup.add(nutMesh);

    // 6. Main Playing Strings & Sympathetic Tarab Strings
    const mainStringCount = 6;
    for (let i = 0; i < mainStringCount; i++) {
        const t = (i / (mainStringCount - 1)) - 0.5;
        const xLangot = t * 0.022 * S;
        const xBridge = t * 0.048 * S;
        const xNut = t * (neckHalfWAt(nutU) * 1.38);
        const yHead = neckTopY - 0.028 * S;
        makeStrutBetween(
            `sitar_string_low_${i}`,
            [xLangot, langotY + 0.006 * S, 0.022 * S],
            [xBridge, jawariY, jawariTopZ + 0.003 * S],
            L.rString, matBrass, { parent: sitarGroup, radialSeg: 5, shadow: false, embed: 0.002 * S }
        );
        makeStrutBetween(
            `sitar_string_main_${i}`,
            [xBridge, jawariY, jawariTopZ + 0.003 * S],
            [xNut, nutY, nutZ + 0.008 * S],
            L.rString, matBrass, { parent: sitarGroup, radialSeg: 5, shadow: false, embed: 0.002 * S }
        );
        makeStrutBetween(
            `sitar_string_head_${i}`,
            [xNut, nutY, nutZ + 0.008 * S],
            [xNut * 0.85, yHead, neckFrontZAt(0.96) + 0.002 * S],
            L.rString, matBrass, { parent: sitarGroup, radialSeg: 5, shadow: false, embed: 0.002 * S }
        );
    }

    const tarabStringCount = 5;
    for (let i = 0; i < tarabStringCount; i++) {
        const frac = i / (tarabStringCount - 1);
        const uPeg = 0.24 + frac * 0.44;
        const yPeg = neckStartY + L.neckLen * uPeg;
        const xStart = -0.022 * S + frac * 0.026 * S;
        const xEnd = -neckHalfWAt(uPeg) + 0.004 * S;
        makeStrutBetween(
            `sitar_tarab_string_${i}`,
            [xStart, tarabBridgeY, tarabBridgeZ + 0.007 * S],
            [xEnd, yPeg, neckFrontZAt(uPeg) + 0.004 * S],
            L.rTarabString, matBrass, { parent: sitarGroup, radialSeg: 4, shadow: false, embed: 0.002 * S }
        );
    }

    // 7. Iconic Main Tuning Pegs (Khunti) & Side Sympathetic Pegs (Tarab Khunti)
    const mainPegGeo = makeLatheProfile([
        [0, 0],
        [0.0065 * S, 0.002 * S],
        [0.0080 * S, 0.044 * S],
        [0.0115 * S, 0.068 * S],
        [L.rPegHead, 0.088 * S],
        [L.rPegHead * 0.82, 0.104 * S],
        [0, 0.112 * S]
    ], 10);
    const pegCapGeo = makeLatheProfile([
        [0, 0],
        [L.rPegHead * 0.72, 0.002 * S],
        [L.rPegHead * 0.56, 0.012 * S],
        [0, 0.016 * S]
    ], 10);

    const mainPegSpecs = [
        { side: 1, u: 0.96, zOff: -0.005 * S },
        { side: 1, u: 0.90, zOff: -0.008 * S },
        { side: 1, u: 0.84, zOff: -0.005 * S },
        { side: -1, u: 0.94, zOff: -0.006 * S },
        { side: -1, u: 0.87, zOff: -0.008 * S }
    ];
    mainPegSpecs.forEach((sp, idx) => {
        const py = neckStartY + L.neckLen * sp.u;
        const hw = neckHalfWAt(sp.u);
        const peg = markNamedPart(makeMesh(`sitar_khunti_peg_${idx}`, mainPegGeo, matWoodDark));
        peg.position.set(sp.side * (hw - 0.014 * S), py, sp.zOff);
        peg.rotation.z = sp.side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const cap = makeMesh(`sitar_khunti_cap_${idx}`, pegCapGeo, matIvory);
        cap.position.set(0, 0.105 * S, 0);
        peg.add(cap);
        sitarGroup.add(peg);
    });

    // Front-angled chikari peg on upper headstock (+Z)
    const frontPeg = markNamedPart(makeMesh('sitar_khunti_front', mainPegGeo, matWoodDark));
    frontPeg.position.set(-0.014 * S, neckStartY + L.neckLen * 0.92, neckFrontZAt(0.92) - 0.014 * S);
    frontPeg.rotation.x = Math.PI * 0.44;
    frontPeg.rotation.z = 0.18;
    const frontCap = makeMesh('sitar_khunti_front_cap', pegCapGeo, matIvory);
    frontCap.position.set(0, 0.105 * S, 0);
    frontPeg.add(frontCap);
    sitarGroup.add(frontPeg);
    mainPegGeo.dispose();
    pegCapGeo.dispose();

    const tarabPegGeo = makeLatheProfile([
        [0, 0],
        [0.0038 * S, 0.002 * S],
        [0.0052 * S, 0.026 * S],
        [L.rTarabHead, 0.042 * S],
        [0, 0.050 * S]
    ], 8);
    const tarabPegCount = 8;
    for (let i = 0; i < tarabPegCount; i++) {
        const u = 0.22 + (i / (tarabPegCount - 1)) * 0.48;
        const py = neckStartY + L.neckLen * u;
        const hw = neckHalfWAt(u);
        const tPeg = makeMesh(`sitar_tarab_peg_${i}`, tarabPegGeo, i % 2 === 0 ? matIvory : matWoodDark);
        tPeg.position.set(-(hw - 0.010 * S), py, -0.004 * S);
        tPeg.rotation.z = Math.PI * 0.5;
        sitarGroup.add(tPeg);
    }
    tarabPegGeo.dispose();

    // 8. Carved Lotus Headstock Finial (Sira)
    const scrollPts = [
        [-0.026 * S, 0], [0.026 * S, 0], [0.032 * S, 0.036 * S],
        [0.020 * S, 0.072 * S], [0.004 * S, 0.095 * S],
        [-0.018 * S, 0.088 * S], [-0.030 * S, 0.056 * S]
    ];
    const finialMesh = markNamedPart(makeMesh('sitar_headstock_finial', makeBeveledExtrude(scrollPts, 0.028 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }), matWoodDark));
    finialMesh.position.set(0, neckTopY - 0.010 * S, -0.008 * S);
    sitarGroup.add(finialMesh);

    const finialBud = makeMesh('sitar_headstock_bud', new THREE.SphereGeometry(0.015 * S, 10, 8), matIvory);
    finialBud.position.set(-0.004 * S, neckTopY + 0.086 * S, -0.008 * S);
    sitarGroup.add(finialBud);

    // 9. Optional Secondary Upper Resonator Gourd (Upper Tumba)
    if (hasUpperTumba) {
        const uTumba = 0.78;
        const uy = neckStartY + L.neckLen * uTumba;
        const neckBackZ = neckBackZAt(uTumba);
        const upperCenterZ = neckBackZ - L.rUpperTumba - 0.024 * S;

        makeStrutBetween(
            'sitar_upper_tumba_stem',
            [0, uy, neckBackZ + 0.012 * S],
            [0, uy, upperCenterZ + L.rUpperTumba * 0.72],
            0.013 * S, matBrass, { parent: sitarGroup, radialSeg: 8, embed: 0.006 * S }
        );
        const upperCollar = makeMesh('sitar_upper_tumba_collar', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12), matIvory);
        upperCollar.position.set(0, uy, neckBackZ - 0.012 * S);
        sitarGroup.add(upperCollar);

        const upperGourdGeo = makeLatheProfile([
            [0, 0],
            [L.rUpperTumba * 0.42, 0.012 * S],
            [L.rUpperTumba * 0.92, 0.055 * S],
            [L.rUpperTumba * 1.00, 0.102 * S],
            [L.rUpperTumba * 0.78, 0.148 * S],
            [L.rUpperTumba * 0.36, 0.172 * S],
            [0, 0.180 * S]
        ], 16);
        const upperGourd = markNamedPart(makeMesh('sitar_upper_tumba', upperGourdGeo, matWoodMain));
        upperGourd.position.set(0, uy, upperCenterZ + 0.090 * S);
        upperGourd.rotation.x = -Math.PI * 0.5;
        sitarGroup.add(upperGourd);
        upperGourdGeo.dispose();

        const upperCap = makeMesh('sitar_upper_tumba_cap', new THREE.SphereGeometry(0.016 * S, 10, 8), matIvory);
        upperCap.position.set(0, uy, upperCenterZ - 0.088 * S);
        sitarGroup.add(upperCap);
    }

    // 10. Base Support: Carved Wooden Stage Display Stand OR Velvet Gaddi Ring Cushion
    if (hasStageStand) {
        const plinth = markNamedPart(makeMesh('stand_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.standPlinthW, L.standPlinthH, L.standPlinthD, 0.012 * S, 2, 2.5)), matWoodDark));
        plinth.position.set(0, L.standPlinthH * 0.5, -0.02 * S);
        animGroup.add(plinth);

        // Localized stage footlight strip along plinth front-top recess
        const lightBar = markNamedPart(makeMesh('stand_stage_uplight', makeRoundedBox(L.standPlinthW * 0.52, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4), matGlow, false));
        lightBar.position.set(0, L.standPlinthH + 0.003 * S, L.standPlinthD * 0.38 - 0.02 * S);
        animGroup.add(lightBar);

        // Front brass nameplate plaque mounted cleanly on +Z plinth face
        const plaqueFrame = markNamedPart(makeMesh('stand_plaque_frame', makeRoundedBox(0.18 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass));
        mountOnBounds(plaqueFrame, plinth, '+z', 0.003 * S, [0, 0.006 * S, 0], animGroup);
        mountSurfaceDecal('stand_plaque_decal', plaqueFrame, decalPlaque, [0.16 * S, 0.048 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, parent: animGroup
        });

        // Sculpted twin side uprights + rear A-frame support leg + velvet cradle yoke
        const yokeY = tumbaCenterY + 0.42 * S;
        const yokeZ = -0.095 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * 0.145 * S;
            makeStrutBetween(
                `stand_cradle_post_${tag}`,
                [postX, L.standPlinthH * 0.6, 0.055 * S],
                [sgn * 0.125 * S, L.standCradleY + 0.03 * S, 0.045 * S],
                0.014 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
            );
            const pad = makeMesh(`stand_cradle_pad_${tag}`, makeRoundedBox(0.036 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, 2.3), matVelvet);
            pad.position.set(sgn * 0.122 * S, L.standCradleY + 0.034 * S, 0.015 * S);
            pad.rotation.z = sgn * -0.45;
            animGroup.add(pad);

            const brassFoot = makeMesh(`stand_foot_${tag}_f`, makeRoundedBox(0.038 * S, 0.014 * S, 0.038 * S, 0.005 * S, 1, 2.5), matBrass);
            brassFoot.position.set(sgn * (L.standPlinthW * 0.42), 0.007 * S, L.standPlinthD * 0.36 - 0.02 * S);
            const brassFootB = makeMesh(`stand_foot_${tag}_b`, makeRoundedBox(0.038 * S, 0.014 * S, 0.038 * S, 0.005 * S, 1, 2.5), matBrass);
            brassFootB.position.set(sgn * (L.standPlinthW * 0.42), 0.007 * S, -L.standPlinthD * 0.38 - 0.02 * S);
            animGroup.add(brassFoot, brassFootB);
        }

        // Curved rear spine support column rising to neck cradle yoke
        makeStrutBetween(
            'stand_rear_spine',
            [0, L.standPlinthH * 0.6, -L.standPlinthD * 0.36 - 0.02 * S],
            [0, yokeY, yokeZ],
            [0.018 * S, 0.013 * S], matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            'stand_cross_brace',
            [-0.135 * S, L.standCradleY - 0.02 * S, 0.048 * S],
            [0.135 * S, L.standCradleY - 0.02 * S, 0.048 * S],
            0.011 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
        );

        const yokePts = [
            [-0.068 * S, yokeY, yokeZ + 0.075 * S],
            [-0.048 * S, yokeY, yokeZ + 0.020 * S],
            [0, yokeY, yokeZ],
            [0.048 * S, yokeY, yokeZ + 0.020 * S],
            [0.068 * S, yokeY, yokeZ + 0.075 * S]
        ];
        const neckYoke = markNamedPart(makeMesh('stand_neck_yoke', makeTaperedTube(yokePts, 0.012 * S, 10, 8), matVelvet));
        animGroup.add(neckYoke);
    } else {
        // Traditional round rosewood floor pad + braided velvet gaddi ring cushion
        const floorPadGeo = makeLatheProfile([
            [0, 0],
            [0.21 * S, 0],
            [0.215 * S, 0.014 * S],
            [0.198 * S, 0.024 * S],
            [0, 0.024 * S]
        ], 20);
        const floorPad = markNamedPart(makeMesh('gaddi_floor_pad', floorPadGeo, matWoodDark));
        animGroup.add(floorPad);
        floorPadGeo.dispose();

        const gaddiRing = markNamedPart(makeMesh('gaddi_velvet_ring', new THREE.TorusGeometry(0.118 * S, 0.036 * S, 10, 22), matVelvet));
        gaddiRing.rotation.x = Math.PI * 0.5;
        gaddiRing.position.set(0, 0.048 * S, 0);
        animGroup.add(gaddiRing);

        const gaddiBraid = makeMesh('gaddi_gold_braid', new THREE.TorusGeometry(0.148 * S, 0.008 * S, 6, 22), matBrass);
        gaddiBraid.rotation.x = Math.PI * 0.5;
        gaddiBraid.position.set(0, 0.046 * S, 0);
        animGroup.add(gaddiBraid);

        // Small brass mizrab plectrum + warm jewel accent resting on front pad rim
        const mizrab = makeMesh('sitar_mizrab_plectrum', new THREE.TorusGeometry(0.015 * S, 0.0035 * S, 6, 12), matBrass);
        mizrab.position.set(0.145 * S, 0.034 * S, 0.095 * S);
        mizrab.rotation.set(0.55, 0.4, 0.2);
        const jewelLamp = makeMesh('gaddi_accent_jewel', new THREE.SphereGeometry(0.012 * S, 8, 6), matGlow, false);
        jewelLamp.position.set(-0.155 * S, 0.030 * S, 0.088 * S);
        animGroup.add(mizrab, jewelLamp);
    }

    // ---- Sockets & Colliders ----
    addSocket('grip', sitarGroup, [0, neckStartY + L.neckLen * 0.42, neckFrontZAt(0.42)], [0, 0, 0], { provides: 'prop_small' });
    addSocket('tabletop_center', animGroup, [0.14 * S, hasStageStand ? L.standPlinthH : 0.024 * S, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([tumbaMesh, tabliMesh], { name: 'col_sitar_tumba', type: 'sphere', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(neckMesh, { name: 'col_sitar_neck', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}