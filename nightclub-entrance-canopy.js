// Asset: nightclub_entrance_canopy | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi cantilevered nightclub marquee canopy with recessed VIP vestibule, neon signage, stanchions & rear service detail.

export const meta = {
    id: 'nightclub_entrance_canopy',
    name: 'Nightclub Entrance Canopy',
    pack: 'cyberpunk_district',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['nightclub', 'canopy', 'marquee', 'neon', 'cyberpunk', 'entrance', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'velvet_magenta', options: ['velvet_magenta', 'cyber_cyan', 'gold_artdeco'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasVipQueue: { type: 'boolean', group: 'structure', default: true },
        hasCrownSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Velvet Neon Club', values: { colorway: 'velvet_magenta', accentColor: '', canopyWidth: 4.4, hasVipQueue: true, hasCrownSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Alley Side Entry', values: { colorway: 'cyber_cyan', accentColor: '', canopyWidth: 3.6, hasVipQueue: false, hasCrownSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Art Deco VIP', values: { colorway: 'gold_artdeco', accentColor: '', canopyWidth: 5.2, hasVipQueue: true, hasCrownSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Afterhours Glow', values: { colorway: 'velvet_magenta', accentColor: '#FF3B6B', canopyWidth: 4.4, hasVipQueue: true, hasCrownSign: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cyber Crown Marquee', values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', canopyWidth: 4.8, hasVipQueue: false, hasCrownSign: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['neon_street_arcade_sign', 'cyberpunk_dj_booth', 'vip_velvet_rope_barrier', 'rooftop_hvac_exhaust_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['velvet_magenta', 'cyber_cyan', 'gold_artdeco'], 'velvet_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyWidth = clamp(options.canopyWidth, 3.6, 5.2, 4.4);
    const hasVipQueue = options.hasVipQueue !== undefined ? Boolean(options.hasVipQueue) : true;
    const hasCrownSign = options.hasCrownSign !== undefined ? Boolean(options.hasCrownSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyWidth, hasVipQueue, hasCrownSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        velvet_magenta: {
            facade: '#2B2D38', canopy: '#1E1A2E', plinth: '#343844', velvet: '#A81F44',
            brass: '#D8A64A', neon: '#FF3B6B', secondaryNeon: '#00E5FF', warmLamp: '#FFB85C'
        },
        cyber_cyan: {
            facade: '#252E3A', canopy: '#172230', plinth: '#303742', velvet: '#1F5C8C',
            brass: '#B8C4D0', neon: '#00E5FF', secondaryNeon: '#FF3B6B', warmLamp: '#9CEBFF'
        },
        gold_artdeco: {
            facade: '#2B282A', canopy: '#1C1A1E', plinth: '#38363A', velvet: '#961E2C',
            brass: '#E2B454', neon: '#FF9E2C', secondaryNeon: '#FFE08A', warmLamp: '#FFD27A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.velvet_magenta;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        plinthW: (canopyWidth + 1.15) * S,
        plinthH: 0.22 * S,
        plinthD: 4.20 * S,
        wallW: (canopyWidth + 0.36) * S,
        wallH: 3.95 * S,
        wallD: 1.24 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        canopyW: canopyWidth * S,
        canopyH: 0.54 * S,
        canopyD: 2.24 * S,
        rCol: 0.115 * S,
        rStanchion: 0.032 * S,
        rLamp: 0.11 * S,
        rRope: 0.028 * S,
        hasVipQueue,
        hasCrownSign
    });

    const matPlinth = makeMat('mat_club_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02 });
    const matFacade = makeMat('mat_club_facade', 'primary_surface', { color: pal.facade, roughness: 0.82, metalness: 0.05, microKind: 'stone' });
    const matCanopy = makeMat('mat_club_canopy', 'primary_surface', { color: pal.canopy, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines' });
    const matVelvet = makeMat('mat_club_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_club_leather', 'secondary_trim', { color: '#262028', roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_club_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_club_iron', 'metal_hardware', { color: '#39404A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_club_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matNeon = makeMat('mat_club_neon', 'emissive_core', {
        color: neonHex, roughness: 0.16, metalness: 0.06,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.32, nightEmissive: neonHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmLamp = makeMat('mat_club_warm_lamp', 'emissive_core', {
        color: pal.warmLamp, roughness: 0.18, metalness: 0.05,
        emissive: pal.warmLamp, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: pal.warmLamp, dayEmissiveIntensity: 0.24, nightEmissive: pal.warmLamp, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.velvet_magenta;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_club_plinth) matByName.mat_club_plinth.color.set(p.plinth);
        if (matByName.mat_club_facade) matByName.mat_club_facade.color.set(p.facade);
        if (matByName.mat_club_canopy) matByName.mat_club_canopy.color.set(p.canopy);
        if (matByName.mat_club_velvet) matByName.mat_club_velvet.color.set(p.velvet);
        if (matByName.mat_club_brass) matByName.mat_club_brass.color.set(p.brass);
        if (matByName.mat_club_neon) {
            matByName.mat_club_neon.color.set(nHex);
            setDayEmissive(matByName.mat_club_neon, nHex, 0.32);
            setNightEmissive(matByName.mat_club_neon, nHex, 1.55);
        }
        if (matByName.mat_club_warm_lamp) {
            matByName.mat_club_warm_lamp.color.set(p.warmLamp);
            setDayEmissive(matByName.mat_club_warm_lamp, p.warmLamp, 0.24);
            setNightEmissive(matByName.mat_club_warm_lamp, p.warmLamp, 1.35);
        }
    });

    const plinthGroup = [];
    const facadeGroup = [];
    const canopyGroup = [];

    const plinth = markNamedPart(makeMesh('canopy_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGroup.push(plinth);

    const curbTrim = makeMesh('plinth_curb_trim', makeRoundedBox(L.plinthW - 0.18 * S, 0.05 * S, 0.14 * S, 0.016 * S, 2, 2.4), matIron);
    curbTrim.position.set(0, L.plinthH + 0.015 * S, L.plinthD * 0.5 - 0.09 * S);
    animGroup.add(curbTrim);

    const wallBaseY = L.plinthH - 0.02 * S;
    const wallZ = -L.plinthD * 0.5 + L.wallD * 0.5 + 0.24 * S;
    const wallFrontBaseZ = wallZ + L.wallD * 0.5;
    const evalWallFrontZ = (yVal) => wallZ + L.wallD * 0.5 * (1 - (1 - L.wallTaper) * clamp((yVal - wallBaseY) / L.wallH, 0, 1, 0));

    const facadeWall = markNamedPart(makeMesh('club_facade_wall', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matFacade));
    facadeWall.position.set(0, wallBaseY + L.wallH * 0.5, wallZ);
    animGroup.add(facadeWall);
    facadeGroup.push(facadeWall);

    const facadeDado = makeMesh('facade_dado_base', makeRoundedBox(L.wallW + 0.10 * S, 0.52 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matIron);
    facadeDado.position.set(0, wallBaseY + 0.26 * S, wallZ);
    animGroup.add(facadeDado);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH - 0.08 * S, 0.24 * S, 0.035 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const pil = makeMesh(`facade_pilaster_${sgn > 0 ? 'l' : 'r'}`, pilasterGeo, matCanopy);
        pil.position.set(sgn * (L.wallW * 0.5 - 0.24 * S), wallBaseY + L.wallH * 0.5, wallFrontBaseZ - 0.02 * S);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    const cornice = markNamedPart(makeMesh('facade_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.18 * S, 0.24 * S, L.wallD + 0.16 * S, 0.04 * S, 2, 2.5)), matCanopy));
    cornice.position.set(0, wallBaseY + L.wallH + 0.08 * S, wallZ);
    animGroup.add(cornice);
    facadeGroup.push(cornice);

    const corniceBrass = makeMesh('facade_cornice_brass', makeRoundedBox(L.wallW + 0.22 * S, 0.065 * S, L.wallD + 0.20 * S, 0.015 * S, 2, 2.5), matBrass);
    corniceBrass.position.set(0, wallBaseY + L.wallH - 0.02 * S, wallZ);
    animGroup.add(corniceBrass);

    const doorH = 2.18 * S;
    const doorW = 1.66 * S;
    const vestibule = markNamedPart(makeMesh('vip_door_vestibule', makeRecessedPanel(doorW, doorH, 0.30 * S, 0.12 * S, 0.20 * S, 0.024 * S), matBrass));
    vestibule.position.set(0, wallBaseY + doorH * 0.5 + 0.02 * S, wallFrontBaseZ + 0.10 * S);
    animGroup.add(vestibule);

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 1.78 * S, 0.08 * S, 0.02 * S, 2, 2.5));
    const handleGeo = makeRoundedBox(0.05 * S, 0.42 * S, 0.07 * S, 0.018 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`vip_door_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matLeather);
        leaf.position.set(sgn * 0.35 * S, wallBaseY + 0.96 * S, wallFrontBaseZ + 0.11 * S);
        const hdl = makeMesh(`door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        hdl.position.set(sgn * 0.12 * S, wallBaseY + 0.98 * S, wallFrontBaseZ + 0.18 * S);
        animGroup.add(leaf, hdl);
    }
    leafGeo.dispose();
    handleGeo.dispose();

    const transomGlass = makeMesh('door_transom_glass', makeRoundedBox(1.36 * S, 0.22 * S, 0.05 * S, 0.012 * S, 1, 2.5), matGlass, false);
    transomGlass.position.set(0, wallBaseY + 1.98 * S, wallFrontBaseZ + 0.14 * S);
    animGroup.add(transomGlass);

    const carpetStartZ = wallFrontBaseZ + 0.14 * S;
    const carpetEndZ = L.plinthD * 0.5 - 0.14 * S;
    const carpetLen = carpetEndZ - carpetStartZ;
    const carpetCenterZ = (carpetStartZ + carpetEndZ) * 0.5;
    const carpet = markNamedPart(makeMesh('carpet_runner', makeRoundedBox(1.42 * S, 0.036 * S, carpetLen, 0.012 * S, 2, 2.5), matVelvet));
    carpet.position.set(0, L.plinthH + 0.012 * S, carpetCenterZ);
    animGroup.add(carpet);

    const cTrimGeo = makeRoundedBox(0.055 * S, 0.044 * S, carpetLen - 0.04 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const ct = makeMesh(`carpet_trim_${sgn > 0 ? 'l' : 'r'}`, cTrimGeo, matBrass);
        ct.position.set(sgn * 0.72 * S, L.plinthH + 0.014 * S, carpetCenterZ);
        animGroup.add(ct);
    }
    cTrimGeo.dispose();

    const canopyY = wallBaseY + 2.68 * S;
    const canopyRearZ = evalWallFrontZ(canopyY) - 0.12 * S;
    const canopyZ = canopyRearZ + L.canopyD * 0.5;
    const canopyFrontZ = canopyRearZ + L.canopyD;

    const canopyDeck = markNamedPart(makeMesh('canopy_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.06 * S, 2, 2.35)), matCanopy));
    canopyDeck.position.set(0, canopyY, canopyZ);
    animGroup.add(canopyDeck);
    canopyGroup.push(canopyDeck);

    const marqueeTrimTop = makeMesh('marquee_trim_top', makeRoundedBox(L.canopyW + 0.10 * S, 0.075 * S, L.canopyD + 0.08 * S, 0.02 * S, 2, 2.4), matBrass);
    marqueeTrimTop.position.set(0, canopyY + L.canopyH * 0.5 - 0.02 * S, canopyZ);
    const marqueeTrimBot = makeMesh('marquee_trim_bot', makeRoundedBox(L.canopyW + 0.08 * S, 0.065 * S, L.canopyD + 0.06 * S, 0.018 * S, 2, 2.4), matBrass);
    marqueeTrimBot.position.set(0, canopyY - L.canopyH * 0.5 + 0.02 * S, canopyZ);
    animGroup.add(marqueeTrimTop, marqueeTrimBot);

    const neonBarFront = markNamedPart(makeMesh('neon_border_front', makeRoundedBox(L.canopyW + 0.06 * S, 0.052 * S, 0.052 * S, 0.02 * S, 2, 2.2), matNeon, false));
    neonBarFront.position.set(0, canopyY - L.canopyH * 0.5 - 0.02 * S, canopyFrontZ + 0.02 * S);
    animGroup.add(neonBarFront);

    const neonSideGeo = makeRoundedBox(0.052 * S, 0.052 * S, L.canopyD - 0.16 * S, 0.02 * S, 2, 2.2);
    for (const sgn of [-1, 1]) {
        const ns = makeMesh(`neon_border_${sgn > 0 ? 'l' : 'r'}`, neonSideGeo, matNeon, false);
        ns.position.set(sgn * (L.canopyW * 0.5 + 0.025 * S), canopyY - L.canopyH * 0.5 - 0.02 * S, canopyZ);
        animGroup.add(ns);
    }
    neonSideGeo.dispose();

    const marqueeDecalMat = makeCanvasDecal('mat_marquee_front_sign', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: pal.canopy, primaryColor: neonHex, accentColor: pal.brass });
        ctx2d.fillStyle = 'rgba(18, 16, 28, 0.84)';
        ctx2d.fillRect(w * 0.06, h * 0.14, w * 0.88, h * 0.72);
        ctx2d.strokeStyle = neonHex;
        ctx2d.lineWidth = Math.max(4, h * 0.032);
        ctx2d.strokeRect(w * 0.075, h * 0.17, w * 0.85, h * 0.66);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = `900 ${Math.round(h * 0.42)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CLUB NOVA', w * 0.5, h * 0.46, w * 0.78);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = `700 ${Math.round(h * 0.16)}px sans-serif`;
        ctx2d.fillText('VIP LOUNGE  •  OPEN LATE', w * 0.5, h * 0.74, w * 0.76);
    }, {
        width: 512, height: 192, roughness: 0.24, metalness: 0.10, transparent: false,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.16, nightEmissive: neonHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });
    mountSurfaceDecal('marquee_front_sign', canopyDeck, marqueeDecalMat, [L.canopyW * 0.84, L.canopyH * 0.66], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const colBotY = L.plinthH - 0.02 * S;
    const colTopY = canopyY - L.canopyH * 0.5 + 0.04 * S;
    const colH = colTopY - colBotY;
    const colX = L.canopyW * 0.5 - 0.26 * S;
    const colZ = canopyFrontZ - 0.26 * S;
    const colLatheGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.38, 0], [L.rCol * 1.38, 0.16 * S], [L.rCol * 1.04, 0.22 * S],
        [L.rCol, colH - 0.20 * S], [L.rCol * 1.32, colH - 0.12 * S], [L.rCol * 1.32, colH], [0, colH]
    ], 14);
    const colRingGeo = makeRoundedBox(L.rCol * 3.1, 0.10 * S, L.rCol * 3.1, 0.025 * S, 2, 2.5);
    const bracketGeo = makeRoundedBox(0.20 * S, 0.20 * S, 0.14 * S, 0.03 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`canopy_col_${tag}`, colLatheGeo, matIron));
        col.position.set(sgn * colX, colBotY, colZ);
        const baseRing = makeMesh(`col_base_${tag}`, colRingGeo, matBrass);
        baseRing.position.set(sgn * colX, L.plinthH + 0.04 * S, colZ);
        const capRing = makeMesh(`col_cap_${tag}`, colRingGeo, matBrass);
        capRing.position.set(sgn * colX, colTopY - 0.08 * S, colZ);
        animGroup.add(col, baseRing, capRing);
        canopyGroup.push(col);

        const wallTieY = wallBaseY + 3.55 * S;
        const wallTieZ = evalWallFrontZ(wallTieY);
        const brk = makeMesh(`tierod_bracket_${tag}`, bracketGeo, matBrass);
        brk.position.set(sgn * (L.canopyW * 0.36), wallTieY, wallTieZ + 0.04 * S);
        animGroup.add(brk);
        makeStrutBetween(
            `canopy_tierod_${tag}`,
            [sgn * (L.canopyW * 0.36), wallTieY, wallTieZ + 0.06 * S],
            [sgn * (L.canopyW * 0.36), canopyY + L.canopyH * 0.5 - 0.02 * S, canopyFrontZ - 0.34 * S],
            0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
    }
    colLatheGeo.dispose();
    colRingGeo.dispose();
    bracketGeo.dispose();

    const lampGeo = makeLatheProfile([
        [0, 0], [L.rLamp, 0], [L.rLamp * 0.92, 0.045 * S], [L.rLamp * 0.65, 0.06 * S], [0, 0.06 * S]
    ], 12);
    const soffitY = canopyY - L.canopyH * 0.5 - 0.015 * S;
    const lampXs = [-L.canopyW * 0.32, 0, L.canopyW * 0.32];
    let lampIdx = 1;
    for (const lx of lampXs) {
        for (const lz of [canopyZ - L.canopyD * 0.24, canopyZ + L.canopyD * 0.24]) {
            const lp = makeMesh(`soffit_lamp_${lampIdx++}`, lampGeo, matWarmLamp, false);
            lp.position.set(lx, soffitY, lz);
            lp.rotation.x = Math.PI;
            animGroup.add(lp);
        }
    }
    lampGeo.dispose();

    const posterY = wallBaseY + 1.48 * S;
    const posterX = -(L.wallW * 0.5 - 0.72 * S);
    const posterZ = evalWallFrontZ(posterY) + 0.07 * S;
    const posterFrame = markNamedPart(makeMesh('event_poster_frame', makeRecessedPanel(0.76 * S, 1.06 * S, 0.16 * S, 0.07 * S, 0.08 * S, 0.018 * S), matBrass));
    posterFrame.position.set(posterX, posterY, posterZ);
    animGroup.add(posterFrame);

    const posterDecalMat = makeCanvasDecal('mat_event_poster', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141224';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = neonHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.secondaryNeon;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.38, w * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = `900 ${Math.round(w * 0.14)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LIVE DJ', w * 0.5, h * 0.72, w * 0.76);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = `700 ${Math.round(w * 0.09)}px sans-serif`;
        ctx2d.fillText('TONIGHT 22:00', w * 0.5, h * 0.86, w * 0.78);
    }, {
        width: 256, height: 384, roughness: 0.20, metalness: 0.08, transparent: false,
        dayEmissive: pal.secondaryNeon, dayEmissiveIntensity: 0.14, nightEmissive: pal.secondaryNeon, nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('event_poster_decal', posterFrame, posterDecalMat, [0.58 * S, 0.88 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const bladeX = -(L.wallW * 0.5 + 0.36 * S);
    const bladeY = wallBaseY + 2.85 * S;
    const bladeZ = wallZ + 0.16 * S;
    const sideBlade = markNamedPart(makeMesh('side_blade_sign', makeRoundedBox(0.42 * S, 1.48 * S, 0.14 * S, 0.03 * S, 2, 2.4), matCanopy));
    sideBlade.position.set(bladeX, bladeY, bladeZ);
    animGroup.add(sideBlade);
    for (const dy of [-0.46 * S, 0.46 * S]) {
        makeStrutBetween(
            `side_blade_bracket_${dy > 0 ? 'top' : 'bot'}`,
            [-(L.wallW * 0.48), bladeY + dy, bladeZ],
            [bladeX + 0.18 * S, bladeY + dy, bladeZ],
            0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
    }
    const bladeDecalMat = makeCanvasDecal('mat_side_blade_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181426';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = neonHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = neonHex;
        ctx2d.font = `900 ${Math.round(w * 0.42)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        const letters = ['V', 'I', 'P'];
        letters.forEach((ch, idx) => {
            ctx2d.fillText(ch, w * 0.5, h * (0.24 + idx * 0.26), w * 0.72);
        });
    }, {
        width: 128, height: 384, roughness: 0.22, metalness: 0.08, transparent: false,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.18, nightEmissive: neonHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('side_blade_decal', sideBlade, bladeDecalMat, [0.32 * S, 1.34 * S], {
        face: '+z', surfaceOffset: 0.007 * S, parent: animGroup
    });

    const rearZ = wallZ - L.wallD * 0.5;
    const rearDoor = makeMesh('rear_service_door', makeRecessedPanel(0.96 * S, 1.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S), matIron);
    rearDoor.position.set(-0.78 * S, wallBaseY + 0.96 * S, rearZ - 0.05 * S);
    rearDoor.rotation.y = Math.PI;
    const rearHvac = makeMesh('rear_hvac_unit', makeRecessedPanel(0.86 * S, 0.62 * S, 0.34 * S, 0.07 * S, 0.10 * S, 0.02 * S), matIron);
    rearHvac.position.set(0.84 * S, wallBaseY + 1.56 * S, rearZ - 0.12 * S);
    rearHvac.rotation.y = Math.PI;
    animGroup.add(rearDoor, rearHvac);
    makeStrutBetween('rear_conduit_pipe', [0.84 * S, wallBaseY + 1.84 * S, rearZ - 0.08 * S], [0.84 * S, wallBaseY + L.wallH - 0.12 * S, rearZ - 0.08 * S], 0.036 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

    const roofTopY = wallBaseY + L.wallH + 0.20 * S;
    const roofHvac = makeMesh('roof_hvac_box', makeRoundedBox(1.12 * S, 0.54 * S, 0.78 * S, 0.04 * S, 2, 2.5), matIron);
    roofHvac.position.set(-L.wallW * 0.24, roofTopY + 0.25 * S, wallZ);
    const roofVentCap = makeMesh('roof_vent_cap', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.14 * S], [0.28 * S, 0.18 * S], [0.28 * S, 0.24 * S], [0, 0.24 * S]
    ], 12), matBrass);
    roofVentCap.position.set(L.wallW * 0.26, roofTopY - 0.02 * S, wallZ);
    animGroup.add(roofHvac, roofVentCap);

    if (L.hasVipQueue) {
        const stGeo = makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.115 * S, 0.045 * S], [0.055 * S, 0.075 * S],
            [L.rStanchion, 0.10 * S], [L.rStanchion, 0.76 * S], [0.058 * S, 0.80 * S],
            [0.062 * S, 0.86 * S], [0.035 * S, 0.90 * S], [0, 0.91 * S]
        ], 12);
        const stZBack = canopyFrontZ - 0.36 * S;
        const stZFront = L.plinthD * 0.5 - 0.34 * S;
        const stX = 0.88 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stB = makeMesh(`vip_stanchion_${tag}_b`, stGeo, matBrass);
            stB.position.set(sgn * stX, L.plinthH - 0.01 * S, stZBack);
            const stF = makeMesh(`vip_stanchion_${tag}_f`, stGeo, matBrass);
            stF.position.set(sgn * stX, L.plinthH - 0.01 * S, stZFront);
            animGroup.add(stB, stF);

            const ropeMidZ = (stZBack + stZFront) * 0.5;
            const ropeTopY = L.plinthH + 0.77 * S;
            const ropePts = [
                [sgn * stX, ropeTopY, stZBack + 0.02 * S],
                [sgn * stX, ropeTopY - 0.13 * S, ropeMidZ],
                [sgn * stX, ropeTopY, stZFront - 0.02 * S]
            ];
            const ropeMesh = markNamedPart(makeMesh(`vip_velvet_rope_${tag}`, makeTaperedTube(ropePts, L.rRope, 12, 8), matVelvet));
            animGroup.add(ropeMesh);
        }
        stGeo.dispose();

        const podX = Math.max(1.26 * S, L.canopyW * 0.5 - 0.56 * S);
        const podZ = canopyFrontZ - 0.86 * S;
        const podBody = markNamedPart(makeMesh('vip_podium_body', makeRoundedBox(0.46 * S, 1.06 * S, 0.38 * S, 0.035 * S, 2, 2.45, 0.92), matCanopy));
        podBody.position.set(podX, L.plinthH + 0.52 * S, podZ);
        const podDesk = makeMesh('vip_podium_desk', makeRoundedBox(0.54 * S, 0.07 * S, 0.44 * S, 0.02 * S, 2, 2.4), matBrass);
        podDesk.position.set(podX, L.plinthH + 1.06 * S, podZ);
        podDesk.rotation.x = 0.18;
        const podLamp = makeMesh('vip_podium_lamp', makeRoundedBox(0.18 * S, 0.05 * S, 0.06 * S, 0.015 * S, 1, 2.4), matWarmLamp, false);
        podLamp.position.set(podX, L.plinthH + 1.15 * S, podZ - 0.14 * S);
        animGroup.add(podBody, podDesk, podLamp);
        makeStrutBetween('vip_podium_lamp_neck', [podX, L.plinthH + 1.07 * S, podZ - 0.16 * S], [podX, L.plinthH + 1.15 * S, podZ - 0.15 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    }

    if (L.hasCrownSign) {
        const crownW = L.canopyW * 0.56;
        const crownH = 0.88 * S;
        const crownX = 0.22 * S;
        const crownY = canopyY + L.canopyH * 0.5 + crownH * 0.5 - 0.03 * S;
        const crownZ = canopyFrontZ - 0.42 * S;

        const crownBody = markNamedPart(makeMesh('canopy_crown_sign', bakeConvexEdgeHighlight(makeRoundedBox(crownW, crownH, 0.24 * S, 0.045 * S, 2, 2.4)), matCanopy));
        crownBody.position.set(crownX, crownY, crownZ);
        const crownHalo = makeMesh('canopy_crown_neon', makeRoundedBox(crownW + 0.08 * S, crownH + 0.08 * S, 0.08 * S, 0.03 * S, 2, 2.3), matNeon, false);
        crownHalo.position.set(crownX, crownY, crownZ - 0.04 * S);
        animGroup.add(crownBody, crownHalo);
        canopyGroup.push(crownBody);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `crown_brace_${sgn > 0 ? 'l' : 'r'}`,
                [crownX + sgn * (crownW * 0.34), crownY + 0.12 * S, crownZ - 0.10 * S],
                [crownX + sgn * (crownW * 0.34), canopyY + L.canopyH * 0.5 - 0.02 * S, canopyZ - L.canopyD * 0.24],
                0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const crownDecalMat = makeCanvasDecal('mat_crown_sign_face', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#161326';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = neonHex;
            ctx2d.font = `900 ${Math.round(h * 0.48)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('★ VIP ★', w * 0.5, h * 0.52, w * 0.82);
        }, {
            width: 512, height: 192, roughness: 0.20, metalness: 0.12, transparent: false,
            dayEmissive: neonHex, dayEmissiveIntensity: 0.22, nightEmissive: neonHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('crown_sign_decal', crownBody, crownDecalMat, [crownW * 0.88, crownH * 0.78], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.02 * S, L.plinthD * 0.5 - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.04 * S, wallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.34, wallBaseY + 1.55 * S, evalWallFrontZ(wallBaseY + 1.55 * S) + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_club_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(facadeGroup, { name: 'col_club_facade', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(canopyGroup, { name: 'col_club_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}