// Asset: indian_sitar | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Classical Indian Sitar with carved tumba gourd, arched brass frets, lotus pegs & concert stage stand/bolster.

export const meta = {
    id: 'indian_sitar',
    name: 'Classical Indian Sitar',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'cultural_artifact'],
    sceneTags: ['sitar', 'indian', 'music', 'instrument', 'stage', 'wood', 'brass', 'vinyl_chibi'],
    region: ['south_asia', 'india'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_teak', options: ['royal_teak', 'ivory_rosewood', 'saffron_concert'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.04 },
        hasUpperTumba: { type: 'boolean', group: 'structure', default: true },
        hasStageStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Concert Sitar', values: { colorway: 'royal_teak', accentColor: '', neckLength: 1.0, hasUpperTumba: true, hasStageStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floor Bolster Sitar', values: { colorway: 'ivory_rosewood', accentColor: '', neckLength: 0.88, hasUpperTumba: false, hasStageStand: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Maestro Sitar', values: { colorway: 'saffron_concert', accentColor: '', neckLength: 1.14, hasUpperTumba: true, hasStageStand: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Evening Raga Stage', values: { colorway: 'royal_teak', accentColor: '#FF9E2C', neckLength: 1.04, hasUpperTumba: true, hasStageStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Gourd Stand Sitar', values: { colorway: 'ivory_rosewood', accentColor: '#FFD166', neckLength: 0.96, hasUpperTumba: false, hasStageStand: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['indian_tabla_pair', 'indian_tanpura_drone', 'indian_harmonium_box', 'stage_carpet_bolster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_teak', 'ivory_rosewood', 'saffron_concert'], 'royal_teak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.88, 1.14, 1.0);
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
            wood: '#8D522B', darkWood: '#5A3018', standWood: '#4A2B18',
            ivory: '#F5E9D3', brass: '#D9A74A', velvet: '#8C1D2C',
            cord: '#2A1E1B', glow: '#FF9E2C'
        },
        ivory_rosewood: {
            wood: '#6B2E26', darkWood: '#421915', standWood: '#331D1A',
            ivory: '#FAF3E3', brass: '#DFB660', velvet: '#1F4B6E',
            cord: '#231A18', glow: '#FFD166'
        },
        saffron_concert: {
            wood: '#B06A2E', darkWood: '#6E3B16', standWood: '#522E17',
            ivory: '#FFF4DC', brass: '#E2B04A', velvet: '#B84A1E',
            cord: '#2E1F18', glow: '#FFB833'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_teak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGourd: 0.185 * S,
        gourdH: 0.355 * S,
        gourdDepthScale: 0.78,
        tabliW: 0.285 * S,
        tabliH: 0.275 * S,
        tabliThick: 0.022 * S,
        tabliZ: 0.118 * S,
        guluH: 0.085 * S,
        neckBaseY: 0.385 * S,
        neckLen: 0.76 * neckLength * S,
        neckW: 0.088 * S,
        neckD: 0.036 * S,
        neckTopY: (0.385 + 0.76 * neckLength) * S,
        fretboardFrontZ: 0.126 * S,
        rUpperGourd: 0.112 * S,
        standPlinthW: 0.44 * S,
        standPlinthD: 0.42 * S,
        standPlinthH: 0.056 * S,
        sitarBaseY: hasStageStand ? 0.155 * S : 0.068 * S,
        sitarTiltX: hasStageStand ? -0.10 : -0.14,
        rCushion: 0.245 * S,
        cushionH: 0.105 * S,
        hasUpperTumba,
        hasStageStand
    });

    const matWood = makeMat('mat_sitar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.56, metalness: 0.04,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_sitar_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.64, metalness: 0.03, microKind: 'wood'
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matIvory = makeMat('mat_sitar_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_sitar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_sitar_strings', 'metal_hardware', {
        color: '#D5DEE6', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_sitar_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_sitar_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRosetteDecal = makeCanvasDecal('mat_sitar_rosette_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        ctx.strokeStyle = '#F5E9D3';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D9A74A';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        const petals = 12;
        for (let i = 0; i < petals; i++) {
            const a = (i / petals) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.fillStyle = i % 2 === 0 ? 'rgba(245,233,211,0.88)' : 'rgba(217,167,74,0.82)';
            ctx.beginPath();
            ctx.moveTo(0, -rMax * 0.24);
            ctx.quadraticCurveTo(rMax * 0.15, -rMax * 0.52, 0, -rMax * 0.78);
            ctx.quadraticCurveTo(-rMax * 0.15, -rMax * 0.52, 0, -rMax * 0.24);
            ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = '#5A3018';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5E9D3';
        ctx.lineWidth = 6;
        ctx.stroke();
    }, { size: 512, roughness: 0.42, metalness: 0.06, clipCircle: true });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1B12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D9A74A';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5E9D3';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CONCERT SITAR', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#D9A74A';
        ctx.font = '600 24px Georgia, serif';
        ctx.fillText('HINDUSTANI CLASSICAL', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_teak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sitar_wood) matByName.mat_sitar_wood.color.set(p.wood);
        if (matByName.mat_sitar_dark_wood) matByName.mat_sitar_dark_wood.color.set(p.darkWood);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_sitar_ivory) matByName.mat_sitar_ivory.color.set(p.ivory);
        if (matByName.mat_sitar_brass) matByName.mat_sitar_brass.color.set(p.brass);
        if (matByName.mat_sitar_velvet) matByName.mat_sitar_velvet.color.set(p.velvet);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.22);
            setNightEmissive(matByName.mat_stage_glow, g, 1.55);
        }
    });

    // ---- 1. Stage Display Stand or Floor Bolster Cushion ----
    const baseGroup = makeGroup('sitar_base_group');
    animGroup.add(baseGroup);

    if (L.hasStageStand) {
        const plinthBot = markNamedPart(makeMesh(
            'stand_plinth_base',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standPlinthW, L.standPlinthH * 0.58, L.standPlinthD, 0.016 * S, 2, 2.4)),
            matStandWood
        ));
        plinthBot.position.set(0, L.standPlinthH * 0.29 + 0.014 * S, -0.02 * S);
        baseGroup.add(plinthBot);

        const plinthTop = makeMesh(
            'stand_plinth_tier',
            makeRoundedBox(L.standPlinthW - 0.045 * S, L.standPlinthH * 0.48, L.standPlinthD - 0.045 * S, 0.012 * S, 2, 2.4),
            matDarkWood
        );
        plinthTop.position.set(0, L.standPlinthH * 0.78 + 0.012 * S, -0.02 * S);
        baseGroup.add(plinthTop);

        const velvetDeck = makeMesh(
            'stand_velvet_deck',
            makeRoundedBox(L.standPlinthW - 0.095 * S, 0.012 * S, L.standPlinthD - 0.095 * S, 0.006 * S, 1, 2.5),
            matVelvet
        );
        velvetDeck.position.set(0, L.standPlinthH + 0.016 * S, -0.02 * S);
        baseGroup.add(velvetDeck);

        const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], lodSeg(10, 6));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.standPlinthW * 0.42), 0, -0.02 * S + sz * (L.standPlinthD * 0.40));
                baseGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Front brass plaque mounted proud of plinth front
        const plaqueFrame = markNamedPart(makeMesh(
            'stand_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.4)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, plinthBot, '+z', 0.002 * S, [0, 0.004 * S, 0], baseGroup);
        mountSurfaceDecal('stand_plaque_decal', plaqueFrame, matPlaqueDecal, [0.142 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Warm localized stage footlight bar recessed in front deck
        const lightHousing = makeMesh('stand_footlight_housing', makeRoundedBox(0.18 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
        lightHousing.position.set(0, L.standPlinthH + 0.022 * S, L.standPlinthD * 0.34);
        const lightLens = makeMesh('stand_footlight_lens', makeRoundedBox(0.15 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
        lightLens.position.set(0, L.standPlinthH + 0.028 * S, L.standPlinthD * 0.334);
        baseGroup.add(lightHousing, lightLens);

        // Twin curved gourd cradle arms + velvet cushions
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `stand_cradle_post_${tag}`,
                [sgn * 0.145 * S, L.standPlinthH + 0.01 * S, 0.04 * S],
                [sgn * 0.125 * S, L.sitarBaseY + 0.085 * S, 0.02 * S],
                [0.018 * S, 0.014 * S],
                matStandWood,
                { parent: baseGroup, embed: 0.016 * S, radialSeg: lodSeg(10, 6) }
            );
            const pad = makeMesh(`stand_cradle_pad_${tag}`, makeRoundedBox(0.032 * S, 0.068 * S, 0.095 * S, 0.012 * S, 2, 2.3), matVelvet);
            pad.position.set(sgn * 0.118 * S, L.sitarBaseY + 0.095 * S, 0.015 * S);
            pad.rotation.z = sgn * 0.42;
            baseGroup.add(pad);
        }

        // Angled rear spine mast + rear A-frame brace + velvet neck yoke
        const mastTopY = L.sitarBaseY + L.neckBaseY + L.neckLen * 0.46;
        const mastTopZ = -0.095 * S;
        makeStrutBetween(
            'stand_spine_mast',
            [0, L.standPlinthH + 0.01 * S, -0.145 * S],
            [0, mastTopY, mastTopZ],
            [0.022 * S, 0.016 * S],
            matStandWood,
            { parent: baseGroup, embed: 0.018 * S, radialSeg: lodSeg(10, 6) }
        );
        makeStrutBetween(
            'stand_rear_brace',
            [0, L.standPlinthH + 0.01 * S, -0.195 * S],
            [0, mastTopY * 0.56, -0.12 * S],
            0.013 * S,
            matBrass,
            { parent: baseGroup, embed: 0.016 * S, radialSeg: lodSeg(8, 6) }
        );

        const yokePts = [
            [-0.062 * S, mastTopY, mastTopZ + 0.085 * S],
            [-0.056 * S, mastTopY, mastTopZ + 0.025 * S],
            [0, mastTopY, mastTopZ - 0.005 * S],
            [0.056 * S, mastTopY, mastTopZ + 0.025 * S],
            [0.062 * S, mastTopY, mastTopZ + 0.085 * S]
        ];
        const neckYoke = markNamedPart(makeMesh('stand_neck_yoke', makeTaperedTube(yokePts, 0.014 * S, lodSeg(16, 10), lodSeg(8, 6)), matVelvet));
        const yokeCollar = makeMesh('stand_yoke_collar', makeRoundedBox(0.052 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.4), matBrass);
        yokeCollar.position.set(0, mastTopY, mastTopZ);
        baseGroup.add(neckYoke, yokeCollar);
    } else {
        // Royal embroidered floor bolster cushion (Gaddi)
        const cushionGeo = makeLatheProfile([
            [0, 0],
            [L.rCushion * 0.90, 0],
            [L.rCushion, L.cushionH * 0.36],
            [L.rCushion * 0.96, L.cushionH * 0.78],
            [L.rCushion * 0.64, L.cushionH],
            [L.rCushion * 0.28, L.cushionH * 0.68],
            [0, L.cushionH * 0.58]
        ], lodSeg(20, 12));
        const cushionMesh = markNamedPart(makeMesh('bolster_cushion_base', cushionGeo, matVelvet));
        baseGroup.add(cushionMesh);
        cushionGeo.dispose();

        const braidGeo = new THREE.TorusGeometry(L.rCushion * 0.97, 0.011 * S, 8, lodSeg(24, 14));
        const braidMesh = makeMesh('bolster_gold_braid', braidGeo, matBrass);
        braidMesh.rotation.x = Math.PI * 0.5;
        braidMesh.position.y = L.cushionH * 0.44;
        baseGroup.add(braidMesh);

        const tasselGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.008 * S], [0.010 * S, 0.042 * S], [0, 0.048 * S]], 8);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const tassel = makeMesh(`bolster_tassel_${i}`, tasselGeo, matBrass);
            tassel.position.set(Math.cos(a) * L.rCushion * 0.98, 0.012 * S, Math.sin(a) * L.rCushion * 0.98);
            tassel.rotation.z = -Math.cos(a) * 0.35;
            tassel.rotation.x = Math.sin(a) * 0.35;
            baseGroup.add(tassel);
        }
        tasselGeo.dispose();

        // Small brass stage diya lamp on front-right edge for nightMode glow
        const diyaGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.042 * S, 0.022 * S], [0.030 * S, 0.028 * S], [0, 0.020 * S]], 10);
        const diya = makeMesh('bolster_stage_diya', diyaGeo, matBrass);
        diya.position.set(-L.rCushion * 0.72, 0, L.rCushion * 0.74);
        const diyaFlame = makeMesh('bolster_diya_flame', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
        diyaFlame.scale.set(0.85, 1.45, 0.85);
        diyaFlame.position.set(-L.rCushion * 0.72, 0.036 * S, L.rCushion * 0.74);
        baseGroup.add(diya, diyaFlame);
        diyaGeo.dispose();
    }

    // ---- 2. Classical Indian Sitar Assembly ----
    const sitarGroup = makeGroup('sitar_instrument_group');
    sitarGroup.position.set(0, L.sitarBaseY, 0.015 * S);
    sitarGroup.rotation.x = L.sitarTiltX;
    animGroup.add(sitarGroup);

    // 2A. Main Resonator Gourd (Tumba)
    const tumbaGeo = makeLatheProfile([
        [0, 0],
        [L.rGourd * 0.42, 0.015 * S],
        [L.rGourd * 0.86, 0.075 * S],
        [L.rGourd * 1.00, L.gourdH * 0.46],
        [L.rGourd * 0.90, L.gourdH * 0.76],
        [L.rGourd * 0.56, L.gourdH * 0.94],
        [L.rGourd * 0.34, L.gourdH],
        [0, L.gourdH]
    ], lodSeg(20, 12), [1.0, 1.0, L.gourdDepthScale]);
    const tumbaMesh = markNamedPart(makeMesh('sitar_tumba_gourd', tumbaGeo, matWood));
    sitarGroup.add(tumbaMesh);
    tumbaGeo.dispose();

    // Sculpted gourd rear meridian ribs for rich back-3/4 silhouette
    for (let i = 0; i < 5; i++) {
        const az = Math.PI + (i - 2) * 0.46;
        const ribPts = [];
        for (let k = 0; k <= 5; k++) {
            const u = 0.14 + (k / 5) * 0.74;
            const rr = L.rGourd * Math.sin(u * Math.PI) * 0.96;
            ribPts.push([
                Math.sin(az) * rr,
                u * L.gourdH,
                Math.cos(az) * rr * L.gourdDepthScale
            ]);
        }
        const rib = makeMesh(`sitar_tumba_rib_${i}`, makeTaperedTube(ribPts, [0.005 * S, 0.009 * S, 0.005 * S], lodSeg(10, 6), 6), matDarkWood);
        sitarGroup.add(rib);
    }

    // 2B. Front Soundboard (Tabli) + Ivory Binding + Rosette Inlay Decal
    const tabliRim = makeMesh(
        'sitar_tabli_ivory_binding',
        makeLatheProfile([
            [0, -0.012 * S], [L.tabliW * 0.525, -0.012 * S],
            [L.tabliW * 0.535, 0.006 * S], [L.tabliW * 0.495, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(20, 12)),
        matIvory
    );
    tabliRim.rotation.x = Math.PI * 0.5;
    tabliRim.scale.set(1.0, 1.0, L.tabliH / L.tabliW);
    tabliRim.position.set(0, L.gourdH * 0.50, L.tabliZ - 0.004 * S);
    sitarGroup.add(tabliRim);

    const tabliMesh = markNamedPart(makeMesh(
        'sitar_tabli_soundboard',
        makeRoundedBox(L.tabliW * 0.88, L.tabliH * 0.88, L.tabliThick, 0.068 * S, 3, 2.0),
        matWood
    ));
    tabliMesh.position.set(0, L.gourdH * 0.50, L.tabliZ + 0.004 * S);
    sitarGroup.add(tabliMesh);

    mountSurfaceDecal(
        'sitar_tabli_rosette_decal',
        tabliMesh,
        matRosetteDecal,
        [L.tabliW * 0.72, L.tabliW * 0.72],
        { face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.025 * S] }
    );

    // 2C. Sculpted Neck-to-Gourd Joint (Gulu)
    const guluGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.086 * S, 0.028 * S],
        [0.056 * S, L.guluH * 0.65], [0.046 * S, L.guluH], [0, L.guluH]
    ], lodSeg(14, 8), [1.0, 1.0, 0.78]);
    const guluMesh = markNamedPart(makeMesh('sitar_gulu_collar', guluGeo, matDarkWood));
    guluMesh.position.set(0, L.gourdH - 0.028 * S, 0.032 * S);
    const guluRing = makeMesh('sitar_gulu_ivory_ring', new THREE.TorusGeometry(0.050 * S, 0.0055 * S, 6, lodSeg(16, 10)), matIvory);
    guluRing.rotation.x = Math.PI * 0.5;
    guluRing.position.set(0, L.gourdH + L.guluH - 0.034 * S, 0.032 * S);
    sitarGroup.add(guluMesh, guluRing);
    guluGeo.dispose();

    // 2D. Long Hollow Neck (Dandi) — Flat Front Fingerboard + Curved Back Spine + Ivory Binding
    const neckCenterY = L.neckBaseY + L.neckLen * 0.5;
    const fingerboard = markNamedPart(makeMesh(
        'sitar_dandi_fingerboard',
        makeRoundedBox(L.neckW, L.neckLen, 0.022 * S, 0.007 * S, 2, 2.4, 0.84),
        matWood
    ));
    fingerboard.position.set(0, neckCenterY, L.fretboardFrontZ - 0.011 * S);
    sitarGroup.add(fingerboard);

    const neckSpineGeo = makeLatheProfile([
        [0, 0], [L.neckW * 0.46, 0], [L.neckW * 0.44, L.neckLen * 0.45],
        [L.neckW * 0.37, L.neckLen], [0, L.neckLen]
    ], lodSeg(12, 8), [1.0, 1.0, 0.72]);
    const neckSpine = makeMesh('sitar_dandi_spine', neckSpineGeo, matDarkWood);
    neckSpine.position.set(0, L.neckBaseY, L.fretboardFrontZ - 0.022 * S);
    sitarGroup.add(neckSpine);
    neckSpineGeo.dispose();

    for (const sgn of [-1, 1]) {
        const trimPts = [
            [sgn * (L.neckW * 0.49), L.neckBaseY + 0.01 * S, L.fretboardFrontZ - 0.004 * S],
            [sgn * (L.neckW * 0.415), L.neckTopY - 0.01 * S, L.fretboardFrontZ - 0.004 * S]
        ];
        const sideTrim = makeMesh(`sitar_neck_ivory_trim_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(trimPts, 0.0045 * S, 6, 6), matIvory);
        sitarGroup.add(sideTrim);
    }

    // 2E. 16 Arched Brass Frets (Parda) + Silk Tie Cords
    const fretCount = 16;
    for (let i = 0; i < fretCount; i++) {
        const u = i / (fretCount - 1);
        const musicalU = 0.08 + Math.pow(u, 0.82) * 0.70;
        const fy = L.neckBaseY + musicalU * L.neckLen;
        const halfW = L.neckW * (0.50 - musicalU * 0.07);
        const archPts = [
            [-halfW, fy, L.fretboardFrontZ - 0.006 * S],
            [-halfW * 0.55, fy, L.fretboardFrontZ + 0.012 * S],
            [0, fy, L.fretboardFrontZ + 0.017 * S],
            [halfW * 0.55, fy, L.fretboardFrontZ + 0.012 * S],
            [halfW, fy, L.fretboardFrontZ - 0.006 * S]
        ];
        const fret = makeMesh(`sitar_parda_fret_${i}`, makeTaperedTube(archPts, 0.0032 * S, 8, 6), matBrass);
        sitarGroup.add(fret);

        if (i % 2 === 0) {
            const tie = makeMesh(`sitar_parda_cord_${i}`, makeRoundedBox(halfW * 2.08, 0.005 * S, 0.036 * S, 0.002 * S, 1, 2.4), matCord);
            tie.position.set(0, fy, L.fretboardFrontZ - 0.018 * S);
            sitarGroup.add(tie);
        }
    }

    // 2F. Bridges (Main Jawari + Sympathetic Taraf) & Tailpiece (Langot)
    const bridgeY = L.gourdH * 0.34;
    const jawari = markNamedPart(makeMesh(
        'sitar_jawari_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.034 * S, 0.006 * S, 2, 2.4)),
        matIvory
    ));
    jawari.position.set(0, bridgeY, L.tabliZ + L.tabliThick * 0.5 + 0.012 * S);
    const tarafBridge = makeMesh('sitar_taraf_bridge', makeRoundedBox(0.044 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4), matIvory);
    tarafBridge.position.set(0.008 * S, bridgeY + 0.032 * S, L.tabliZ + L.tabliThick * 0.5 + 0.008 * S);
    const langot = makeMesh('sitar_langot_tailpiece', makeRoundedBox(0.048 * S, 0.028 * S, 0.026 * S, 0.008 * S, 2, 2.3), matIvory);
    langot.position.set(0, 0.042 * S, L.tabliZ * 0.72);
    sitarGroup.add(jawari, tarafBridge, langot);

    // 2G. Dual Ivory Nuts (Ati-Tarkahan) & Carved Headstock Scroll Finial
    const nutY = L.neckTopY - 0.14 * S;
    const nutMain = makeMesh('sitar_nut_main', makeRoundedBox(L.neckW * 0.88, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.4), matIvory);
    nutMain.position.set(0, nutY, L.fretboardFrontZ + 0.006 * S);
    const nutUpper = makeMesh('sitar_nut_guide', makeRoundedBox(L.neckW * 0.82, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4), matIvory);
    nutUpper.position.set(0, nutY + 0.032 * S, L.fretboardFrontZ + 0.005 * S);
    sitarGroup.add(nutMain, nutUpper);

    const scrollPts = [
        [-0.036 * S, 0], [0.036 * S, 0],
        [0.044 * S, 0.042 * S], [0.028 * S, 0.088 * S],
        [0, 0.108 * S], [-0.028 * S, 0.088 * S], [-0.044 * S, 0.042 * S]
    ];
    const headstock = markNamedPart(makeMesh(
        'sitar_headstock_scroll',
        bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, 0.026 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 })),
        matDarkWood
    ));
    headstock.position.set(0, L.neckTopY - 0.012 * S, L.fretboardFrontZ - 0.014 * S);
    const finialGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.012 * S], [0.018 * S, 0.032 * S], [0.008 * S, 0.056 * S], [0, 0.064 * S]], lodSeg(10, 6));
    const finial = makeMesh('sitar_headstock_finial', finialGeo, matIvory);
    finial.position.set(0, L.neckTopY + 0.084 * S, L.fretboardFrontZ - 0.014 * S);
    const headstockGem = makeMesh('sitar_headstock_medallion', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false);
    headstockGem.scale.set(1.0, 1.0, 0.55);
    headstockGem.position.set(0, L.neckTopY + 0.042 * S, L.fretboardFrontZ + 0.002 * S);
    sitarGroup.add(headstock, finial, headstockGem);
    finialGeo.dispose();

    // 2H. 7 Main Lotus Tuning Pegs (Khunti) + 8 Sympathetic Pegs (Taraf)
    const pegGeo = makeLatheProfile([
        [0, 0], [0.0065 * S, 0], [0.008 * S, 0.055 * S],
        [0.019 * S, 0.072 * S], [0.014 * S, 0.095 * S],
        [0.021 * S, 0.112 * S], [0.010 * S, 0.128 * S], [0, 0.132 * S]
    ], lodSeg(10, 6));
    const pegCapGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

    const mainPegSpecs = [
        { sgn: -1, yOff: 0.028 * S }, { sgn: 1, yOff: 0.048 * S },
        { sgn: -1, yOff: 0.070 * S }, { sgn: 1, yOff: 0.092 * S },
        { sgn: -1, yOff: 0.114 * S }, { sgn: 1, yOff: 0.134 * S }
    ];
    for (let i = 0; i < mainPegSpecs.length; i++) {
        const sp = mainPegSpecs[i];
        const py = nutY + sp.yOff;
        const peg = markNamedPart(makeMesh(`sitar_khunti_peg_${i}`, pegGeo, matDarkWood));
        peg.position.set(sp.sgn * (L.neckW * 0.24), py, L.fretboardFrontZ - 0.018 * S);
        peg.rotation.z = -sp.sgn * Math.PI * 0.5;
        const cap = makeMesh(`sitar_khunti_tip_${i}`, pegCapGeo, matIvory);
        cap.position.set(sp.sgn * (L.neckW * 0.24 + 0.130 * S), py, L.fretboardFrontZ - 0.018 * S);
        sitarGroup.add(peg, cap);
    }
    // 7th front-mounted chikari peg on upper right
    const frontPeg = makeMesh('sitar_khunti_peg_front', pegGeo, matDarkWood);
    frontPeg.position.set(-L.neckW * 0.16, nutY + 0.062 * S, L.fretboardFrontZ - 0.012 * S);
    frontPeg.rotation.x = Math.PI * 0.5;
    sitarGroup.add(frontPeg);
    pegGeo.dispose();
    pegCapGeo.dispose();

    const smallPegGeo = makeLatheProfile([
        [0, 0], [0.004 * S, 0], [0.005 * S, 0.032 * S],
        [0.011 * S, 0.044 * S], [0.007 * S, 0.056 * S], [0, 0.058 * S]
    ], 8);
    for (let i = 0; i < 8; i++) {
        const u = 0.22 + (i / 7) * 0.52;
        const sy = L.neckBaseY + u * L.neckLen;
        const speg = makeMesh(`sitar_taraf_peg_${i}`, smallPegGeo, matIvory);
        speg.position.set(-L.neckW * 0.32, sy, L.fretboardFrontZ - 0.016 * S);
        speg.rotation.z = Math.PI * 0.5;
        sitarGroup.add(speg);
    }
    smallPegGeo.dispose();

    // 2I. Taut Steel Main Strings (5 hero strings spanning langot -> jawari -> nut)
    const strZBridge = L.tabliZ + L.tabliThick * 0.5 + 0.024 * S;
    const strZNut = L.fretboardFrontZ + 0.015 * S;
    for (let i = 0; i < 5; i++) {
        const frac = (i - 2) / 2;
        const xBridge = frac * 0.024 * S;
        const xNut = frac * 0.026 * S;
        makeStrutBetween(
            `sitar_string_main_${i}`,
            [xBridge, bridgeY, strZBridge],
            [xNut, nutY, strZNut],
            0.0014 * S,
            matSteel,
            { parent: sitarGroup, embed: 0.004 * S, radialSeg: 5, shadow: false }
        );
        makeStrutBetween(
            `sitar_string_tail_${i}`,
            [frac * 0.014 * S, 0.044 * S, L.tabliZ * 0.76],
            [xBridge, bridgeY, strZBridge],
            0.0014 * S,
            matSteel,
            { parent: sitarGroup, embed: 0.004 * S, radialSeg: 5, shadow: false }
        );
    }

    // 2J. Optional Upper Sympathetic Resonator Gourd (Upper Tumba on -Z neck back)
    if (L.hasUpperTumba) {
        const upY = L.neckBaseY + L.neckLen * 0.72;
        const upCollar = makeMesh('sitar_upper_tumba_collar', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.048 * S], [0, 0.048 * S]], lodSeg(10, 6)), matBrass);
        upCollar.rotation.x = -Math.PI * 0.5;
        upCollar.position.set(0, upY, L.fretboardFrontZ - 0.032 * S);

        const upGourdGeo = makeLatheProfile([
            [0, -L.rUpperGourd],
            [L.rUpperGourd * 0.66, -L.rUpperGourd * 0.76],
            [L.rUpperGourd * 1.00, -L.rUpperGourd * 0.08],
            [L.rUpperGourd * 0.88, L.rUpperGourd * 0.58],
            [L.rUpperGourd * 0.42, L.rUpperGourd * 0.94],
            [0, L.rUpperGourd]
        ], lodSeg(16, 10));
        const upGourd = markNamedPart(makeMesh('sitar_upper_tumba', upGourdGeo, matWood));
        upGourd.position.set(0, upY, L.fretboardFrontZ - 0.068 * S - L.rUpperGourd * 0.88);
        const upCap = makeMesh('sitar_upper_tumba_cap', new THREE.SphereGeometry(0.022 * S, 10, 8), matIvory);
        upCap.position.set(0, upY, L.fretboardFrontZ - 0.068 * S - L.rUpperGourd * 1.82);
        sitarGroup.add(upCollar, upGourd, upCap);
        upGourdGeo.dispose();
    }

    // ---- 3. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.standPlinthD * 0.55], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.hasStageStand ? L.standPlinthH + 0.02 * S : L.cushionH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_sitar_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([tumbaMesh, tabliMesh], { name: 'col_sitar_gourd', type: 'sphere', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([fingerboard, headstock], { name: 'col_sitar_neck', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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