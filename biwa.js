// Asset: biwa | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Japanese Biwa (short-necked wooden lute) with bent ebio pegbox, high frets, bachigawa lacquer guard, display stand & bachi plectrum.
// Archetype: ergonomic_furniture | Rig: static_diorama | Style: vinyl_chibi

export const meta = {
    id: 'biwa',
    name: 'Traditional Japanese Biwa',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'decorative_display'],
    sceneTags: ['biwa', 'lute', 'instrument', 'japanese', 'music', 'stage', 'wood', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kuwa_gold', options: ['kuwa_gold', 'urushi_crimson', 'shitan_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.16, step: 0.06 },
        hasBachiAndStand: { type: 'boolean', group: 'structure', default: true },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Kuwa Mulberry Biwa',
            values: { colorway: 'kuwa_gold', accentColor: '', bodyFullness: 1.0, hasBachiAndStand: true, hasSilkTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Gallery Solo Biwa',
            values: { colorway: 'shitan_ebony', accentColor: '', bodyFullness: 0.86, hasBachiAndStand: false, hasSilkTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Imperial Urushi Stage',
            values: { colorway: 'urushi_crimson', accentColor: '', bodyFullness: 1.16, hasBachiAndStand: true, hasSilkTassel: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Lantern Stage Recital',
            values: { colorway: 'kuwa_gold', accentColor: '#FFB347', bodyFullness: 1.04, hasBachiAndStand: true, hasSilkTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Court Display',
            values: { colorway: 'urushi_crimson', accentColor: '#7CE8FF', bodyFullness: 0.94, hasBachiAndStand: true, hasSilkTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['koto_floor_harp', 'taiko_stage_drum', 'shamisen_stand_set', 'shakuhachi_bamboo_flute'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kuwa_gold', 'urushi_crimson', 'shitan_ebony'], 'kuwa_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyFullness = clamp(options.bodyFullness, 0.86, 1.16, 1.0);
    const hasBachiAndStand = options.hasBachiAndStand !== undefined ? Boolean(options.hasBachiAndStand) : true;
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyFullness, hasBachiAndStand, hasSilkTassel, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        kuwa_gold: {
            board: '#C28A4E',
            bowl: '#6A3820',
            stand: '#3B2318',
            bachigawa: '#7A2524',
            ivory: '#F2E7D0',
            brass: '#D8A84E',
            silk: '#C43836',
            velvet: '#4B2028',
            string: '#EAD9B5',
            glow: '#FFB347'
        },
        urushi_crimson: {
            board: '#B87C44',
            bowl: '#8C221E',
            stand: '#241B1E',
            bachigawa: '#261E24',
            ivory: '#F5ECDA',
            brass: '#E2B452',
            silk: '#D89E38',
            velvet: '#6E1E24',
            string: '#F0E2C0',
            glow: '#FF9E2C'
        },
        shitan_ebony: {
            board: '#CEA066',
            bowl: '#342420',
            stand: '#282B32',
            bachigawa: '#243C38',
            ivory: '#EFE6D2',
            brass: '#C0CAD4',
            silk: '#2E7D5B',
            velvet: '#223834',
            string: '#E6DEC8',
            glow: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.kuwa_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyFullness,
        hasBachiAndStand,
        hasSilkTassel,
        bodyH: 0.56 * S,
        maxHalfW: 0.168 * bodyFullness * S,
        bowlDepth: 0.084 * S,
        boardThick: 0.018 * S,
        boardFrontZ: 0.015 * S,
        neckH: 0.22 * S,
        neckTopY: 0.77 * S,
        neckWBot: 0.072 * S,
        neckWTop: 0.048 * S,
        neckD: 0.036 * S,
        standBaseW: 0.44 * S,
        standBaseD: 0.34 * S,
        standBaseH: 0.056 * S,
        biwaSeatY: hasBachiAndStand ? 0.092 * S : 0.068 * S,
        biwaSeatZ: hasBachiAndStand ? 0.016 * S : 0.008 * S,
        biwaTiltX: hasBachiAndStand ? -0.13 : -0.05
    });

    const evalPearHalfW = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t <= 0.04) return L.maxHalfW * (0.28 + 0.50 * (t / 0.04));
        if (t <= 0.34) {
            const k = (t - 0.04) / 0.30;
            return L.maxHalfW * (0.78 + 0.22 * Math.sin(k * Math.PI * 0.5));
        }
        const k = (t - 0.34) / 0.66;
        const neckHalf = L.neckWBot * 0.52;
        return neckHalf + (L.maxHalfW - neckHalf) * Math.pow(Math.cos(k * Math.PI * 0.5), 1.35);
    };

    const evalBowlDepth = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const env = Math.sin(Math.pow(t, 0.72) * Math.PI);
        return Math.max(0.018 * S, L.bowlDepth * (0.22 + 0.78 * env));
    };

    const matBoard = makeMat('mat_biwa_soundboard', 'wood_natural', {
        color: pal.board, roughness: 0.68, metalness: 0.02, aoMode: 'warm'
    });
    const matBowl = makeMat('mat_biwa_bowl_lacquer', 'primary_surface', {
        color: pal.bowl, roughness: 0.36, metalness: 0.06, clearcoat: 0.42, clearcoatRoughness: 0.24, microKind: 'wood'
    });
    const matStand = makeMat('mat_biwa_stand_wood', 'secondary_trim', {
        color: pal.stand, roughness: 0.42, metalness: 0.05, clearcoat: 0.30, clearcoatRoughness: 0.30, microKind: 'wood'
    });
    const matBachigawa = makeMat('mat_biwa_bachigawa', 'secondary_trim', {
        color: pal.bachigawa, roughness: 0.58, metalness: 0.04, microKind: 'leather'
    });
    const matIvory = makeMat('mat_biwa_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.28, metalness: 0.04, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_biwa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSilk = makeMat('mat_biwa_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVelvet = makeMat('mat_biwa_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matString = makeMat('mat_biwa_string', 'metal_hardware', {
        color: pal.string, roughness: 0.34, metalness: 0.22
    });
    const matInterior = makeMat('mat_biwa_soundhole', 'secondary_trim', {
        color: '#1E1410', roughness: 0.90, metalness: 0.0
    });
    const matGlow = makeMat('mat_biwa_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBachigawaDecal = makeCanvasDecal('decal_bachigawa_motif', (ctx, w, h) => {
        ctx.fillStyle = pal.bachigawa;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);

        ctx.strokeStyle = 'rgba(232, 188, 92, 0.35)';
        ctx.lineWidth = 3;
        for (let row = 0; row < 3; row++) {
            const cy = h * 0.72 + row * 28;
            for (let col = -1; col <= 7; col++) {
                const cx = col * 76 + (row % 2) * 38;
                for (let r = 14; r <= 34; r += 10) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, r, Math.PI, 0);
                    ctx.stroke();
                }
            }
        }

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.bachigawa;
        ctx.beginPath();
        ctx.arc(w * 0.5 + 14, h * 0.40, 28, 0, Math.PI * 2);
        ctx.fill();

        const cloudPts = [[w * 0.22, h * 0.36], [w * 0.78, h * 0.38]];
        ctx.fillStyle = 'rgba(242, 210, 128, 0.85)';
        for (const [cx, cy] of cloudPts) {
            ctx.beginPath();
            ctx.ellipse(cx, cy, 42, 11, 0, 0, Math.PI * 2);
            ctx.ellipse(cx - 18, cy - 8, 22, 9, 0, 0, Math.PI * 2);
            ctx.ellipse(cx + 20, cy + 7, 26, 8, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 224, roughness: 0.48, metalness: 0.18, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('decal_biwa_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#241814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BIWA · 琵琶', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 144, roughness: 0.32, metalness: 0.38, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kuwa_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_biwa_soundboard) matByName.mat_biwa_soundboard.color.set(p.board);
        if (matByName.mat_biwa_bowl_lacquer) matByName.mat_biwa_bowl_lacquer.color.set(p.bowl);
        if (matByName.mat_biwa_stand_wood) matByName.mat_biwa_stand_wood.color.set(p.stand);
        if (matByName.mat_biwa_bachigawa) matByName.mat_biwa_bachigawa.color.set(p.bachigawa);
        if (matByName.mat_biwa_ivory) matByName.mat_biwa_ivory.color.set(p.ivory);
        if (matByName.mat_biwa_brass) matByName.mat_biwa_brass.color.set(p.brass);
        if (matByName.mat_biwa_silk) matByName.mat_biwa_silk.color.set(p.silk);
        if (matByName.mat_biwa_velvet) matByName.mat_biwa_velvet.color.set(p.velvet);
        if (matByName.mat_biwa_string) matByName.mat_biwa_string.color.set(p.string);
        if (matByName.mat_biwa_stage_glow) {
            matByName.mat_biwa_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_biwa_stage_glow, g, 0.18);
            setNightEmissive(matByName.mat_biwa_stage_glow, g, 1.55);
        }
    });

    const biwaGroup = markNamedPart(makeGroup('biwa_instrument_group'));
    biwaGroup.position.set(0, L.biwaSeatY, L.biwaSeatZ);
    biwaGroup.rotation.set(L.biwaTiltX, 0, 0);
    animGroup.add(biwaGroup);

    const bowlStations = [];
    const uList = [0.0, 0.05, 0.14, 0.28, 0.42, 0.58, 0.74, 0.88, 1.0];
    const radialPts = 16;
    for (const u of uList) {
        const rx = Math.max(0.012 * S, evalPearHalfW(u));
        const rz = evalBowlDepth(u);
        const profile = [];
        for (let i = 0; i < radialPts; i++) {
            const ang = (i / radialPts) * Math.PI * 2;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const px = ca * rx;
            const py = sa >= 0 ? sa * 0.006 * S : sa * rz;
            profile.push([px, py]);
        }
        bowlStations.push({ t: u, profile, scaleX: 1, scaleY: 1 });
    }
    const bowlGeo = makeLoftSurface([[0, 0.006 * S, 0], [0, L.bodyH, 0]], bowlStations, {
        tubularSeg: 18, radialSeg: radialPts, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const bowlMesh = markNamedPart(makeMesh('biwa_back_bowl', bowlGeo, matBowl));
    biwaGroup.add(bowlMesh);

    const spinePts = [];
    for (let i = 0; i <= 8; i++) {
        const u = 0.08 + (i / 8) * 0.84;
        spinePts.push([0, u * L.bodyH, -evalBowlDepth(u) + 0.002 * S]);
    }
    const backSpine = makeMesh('biwa_back_rib_spine', makeTaperedTube(spinePts, [0.007 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.007 * S], 12, 8, { profile: 'd_trim', capEnds: true }), matStand);
    const backMedallionGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.007 * S], [0.032 * S, 0.011 * S], [0, 0.012 * S]], 14);
    const backMedallion = markNamedPart(makeMesh('biwa_back_medallion', backMedallionGeo, matBrass));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, L.bodyH * 0.42, -evalBowlDepth(0.42) + 0.003 * S);
    const backMedallionInlay = makeMesh('biwa_back_medallion_inlay', makeLatheProfile([[0, 0], [0.025 * S, 0], [0.024 * S, 0.006 * S], [0, 0.007 * S]], 12), matIvory);
    backMedallionInlay.rotation.x = -Math.PI * 0.5;
    backMedallionInlay.position.set(0, L.bodyH * 0.42, -evalBowlDepth(0.42) - 0.006 * S);
    biwaGroup.add(backSpine, backMedallion, backMedallionInlay);
    backMedallionGeo.dispose();

    const pearPts2D = [];
    const pearSamples = 18;
    for (let i = 0; i <= pearSamples; i++) {
        const u = i / pearSamples;
        pearPts2D.push([evalPearHalfW(u), 0.008 * S + u * (L.bodyH - 0.008 * S)]);
    }
    for (let i = pearSamples - 1; i >= 1; i--) {
        const u = i / pearSamples;
        pearPts2D.push([-evalPearHalfW(u), 0.008 * S + u * (L.bodyH - 0.008 * S)]);
    }
    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pearPts2D, L.boardThick, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
    const boardMesh = markNamedPart(makeMesh('biwa_soundboard', boardGeo, matBoard));
    boardMesh.position.set(0, 0, 0.003 * S);
    biwaGroup.add(boardMesh);

    const bgU0 = 0.25, bgU1 = 0.50;
    const bgPts2D = [];
    for (let i = 0; i <= 6; i++) {
        const u = bgU0 + (i / 6) * (bgU1 - bgU0);
        bgPts2D.push([evalPearHalfW(u) * 0.94, 0.008 * S + u * (L.bodyH - 0.008 * S)]);
    }
    for (let i = 6; i >= 0; i--) {
        const u = bgU0 + (i / 6) * (bgU1 - bgU0);
        bgPts2D.push([-evalPearHalfW(u) * 0.94, 0.008 * S + u * (L.bodyH - 0.008 * S)]);
    }
    const bachigawaMesh = markNamedPart(makeMesh('biwa_bachigawa_guard', makeBeveledExtrude(bgPts2D, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), matBachigawa));
    bachigawaMesh.position.set(0, 0, L.boardFrontZ + 0.002 * S);
    biwaGroup.add(bachigawaMesh);

    const bgMidW = evalPearHalfW(0.375) * 1.72;
    const bgH = (bgU1 - bgU0) * (L.bodyH - 0.008 * S);
    mountSurfaceDecal('decal_bachigawa_art', bachigawaMesh, matBachigawaDecal, [bgMidW * 0.88, bgH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const crescentPts = [
        [0, 0.022 * S], [0.015 * S, 0.016 * S], [0.022 * S, 0], [0.015 * S, -0.016 * S], [0, -0.022 * S],
        [0.008 * S, -0.011 * S], [0.011 * S, 0], [0.008 * S, 0.011 * S]
    ];
    const crescentHoleGeo = makeBeveledExtrude(crescentPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    const crescentRimGeo = makeBeveledExtrude(crescentPts.map(([x, y]) => [x * 1.18, y * 1.14]), 0.004 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * 0.068 * L.bodyFullness * S;
        const cy = L.bodyH * 0.72;
        const rim = makeMesh(`biwa_crescent_rim_${tag}`, crescentRimGeo, matBrass);
        rim.position.set(cx, cy, L.boardFrontZ + 0.001 * S);
        rim.rotation.z = sgn > 0 ? 0.25 : Math.PI - 0.25;
        const hole = makeMesh(`biwa_crescent_hole_${tag}`, crescentHoleGeo, matInterior);
        hole.position.set(cx, cy, L.boardFrontZ + 0.004 * S);
        hole.rotation.z = rim.rotation.z;
        biwaGroup.add(rim, hole);
    }
    crescentHoleGeo.dispose();
    crescentRimGeo.dispose();

    const tailBase = markNamedPart(makeMesh('biwa_tailpiece_fukuju', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.4)), matStand));
    tailBase.position.set(0, 0.088 * S, L.boardFrontZ + 0.008 * S);
    const tailSaddle = makeMesh('biwa_tailpiece_saddle', makeRoundedBox(0.086 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIvory);
    tailSaddle.position.set(0, 0.104 * S, L.boardFrontZ + 0.019 * S);
    const endpinGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.016 * S, 0.012 * S], [0.010 * S, 0.022 * S], [0, 0.024 * S]], 10);
    const endpin = makeMesh('biwa_bottom_endpin', endpinGeo, matBrass);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, 0.012 * S, -0.006 * S);
    biwaGroup.add(tailBase, tailSaddle, endpin);
    endpinGeo.dispose();

    const neckMesh = markNamedPart(makeMesh('biwa_neck', makeRoundedBox(L.neckWBot, L.neckH + 0.04 * S, L.neckD, 0.010 * S, 2, 2.4, 0.72), matBowl));
    neckMesh.position.set(0, L.bodyH + L.neckH * 0.5 - 0.018 * S, -0.004 * S);
    const fingerboard = makeMesh('biwa_fingerboard', makeRoundedBox(L.neckWBot * 0.78, L.neckH + 0.02 * S, 0.010 * S, 0.004 * S, 1, 2.5, 0.76), matStand);
    fingerboard.position.set(0, L.bodyH + L.neckH * 0.5 - 0.012 * S, L.boardFrontZ - 0.002 * S);
    biwaGroup.add(neckMesh, fingerboard);

    const fretHeights = [0.545 * S, 0.605 * S, 0.662 * S, 0.714 * S];
    for (let i = 0; i < fretHeights.length; i++) {
        const fy = fretHeights[i];
        const fw = (0.068 - i * 0.006) * S;
        const fh = (0.016 - i * 0.001) * S;
        const fd = (0.024 - i * 0.0015) * S;
        const fret = makeMesh(`biwa_fret_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(fw, fh, fd, 0.003 * S, 1, 2.6, 0.85)), matStand);
        fret.position.set(0, fy, L.boardFrontZ + fd * 0.35);
        const fretTop = makeMesh(`biwa_fret_inlay_${i + 1}`, makeRoundedBox(fw * 0.92, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.5), matIvory);
        fretTop.position.set(0, fy, L.boardFrontZ + fd * 0.82);
        biwaGroup.add(fret, fretTop);
    }

    const nutMesh = makeMesh('biwa_nut_koma', makeRoundedBox(L.neckWTop * 0.92, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matIvory);
    nutMesh.position.set(0, L.neckTopY + 0.004 * S, L.boardFrontZ + 0.006 * S);
    biwaGroup.add(nutMesh);

    const ebioPts = [
        [0, L.neckTopY - 0.015 * S, -0.004 * S],
        [0, L.neckTopY + 0.048 * S, -0.018 * S],
        [0, L.neckTopY + 0.082 * S, -0.064 * S],
        [0, L.neckTopY + 0.072 * S, -0.132 * S],
        [0, L.neckTopY + 0.048 * S, -0.184 * S]
    ];
    const pegboxCurve = markNamedPart(makeMesh('biwa_pegbox_ebio', makeTaperedTube(ebioPts, [0.024 * S, 0.027 * S, 0.028 * S, 0.025 * S, 0.019 * S], 14, 10, {
        profile: 'rect', aspect: 1.20, squareness: 0.55, capEnds: true
    }), matBowl));
    const pegboxFinial = markNamedPart(makeMesh('biwa_ebio_finial', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.024 * S, 0.009 * S, 2, 2.3)), matBrass));
    pegboxFinial.position.set(0, L.neckTopY + 0.046 * S, -0.192 * S);
    pegboxFinial.rotation.x = 0.42;
    const pegboxCrest = makeMesh('biwa_ebio_crest', makeRoundedBox(0.036 * S, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.4), matIvory);
    pegboxCrest.position.set(0, L.neckTopY + 0.048 * S, -0.200 * S);
    pegboxCrest.rotation.x = 0.42;
    biwaGroup.add(pegboxCurve, pegboxFinial, pegboxCrest);

    const pegGeo = makeLatheProfile([
        [0, 0], [0.005 * S, 0], [0.006 * S, 0.032 * S], [0.011 * S, 0.042 * S],
        [0.013 * S, 0.082 * S], [0.016 * S, 0.096 * S], [0.014 * S, 0.106 * S], [0, 0.108 * S]
    ], 10);
    const pegTipGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.011 * S, 0.010 * S], [0, 0.014 * S]], 10);
    const pegSpecs = [
        { tag: 'l1', sgn: 1, y: L.neckTopY + 0.078 * S, z: -0.072 * S },
        { tag: 'l2', sgn: 1, y: L.neckTopY + 0.064 * S, z: -0.128 * S },
        { tag: 'r1', sgn: -1, y: L.neckTopY + 0.074 * S, z: -0.092 * S },
        { tag: 'r2', sgn: -1, y: L.neckTopY + 0.058 * S, z: -0.148 * S }
    ];
    for (const ps of pegSpecs) {
        const peg = markNamedPart(makeMesh(`biwa_peg_${ps.tag}`, pegGeo, matStand));
        peg.position.set(ps.sgn * 0.012 * S, ps.y, ps.z);
        peg.rotation.z = ps.sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const tip = makeMesh(`biwa_peg_tip_${ps.tag}`, pegTipGeo, matIvory);
        tip.position.set(ps.sgn * 0.118 * S, ps.y, ps.z);
        tip.rotation.z = peg.rotation.z;
        biwaGroup.add(peg, tip);
    }
    pegGeo.dispose();
    pegTipGeo.dispose();

    const rStringList = [0.0028 * S, 0.0025 * S, 0.0022 * S, 0.0020 * S];
    for (let i = 0; i < 4; i++) {
        const xBot = (-1.5 + i) * 0.014 * S;
        const xTop = (-1.5 + i) * 0.0085 * S;
        makeStrutBetween(
            `biwa_string_${i + 1}`,
            [xBot, 0.104 * S, L.boardFrontZ + 0.025 * S],
            [xTop, L.neckTopY + 0.008 * S, L.boardFrontZ + 0.017 * S],
            rStringList[i], matString, { parent: biwaGroup, embed: 0.004 * S, radialSeg: 6, shadow: false }
        );
        const pin = makeMesh(`biwa_tail_pin_${i + 1}`, new THREE.SphereGeometry(0.0055 * S, 6, 6), matBrass, false);
        pin.position.set(xBot, 0.088 * S, L.boardFrontZ + 0.022 * S);
        biwaGroup.add(pin);
    }

    if (hasSilkTassel) {
        const cordPts = [
            [0.016 * S, L.neckTopY + 0.048 * S, -0.175 * S],
            [0.054 * S, L.neckTopY + 0.005 * S, -0.125 * S],
            [0.068 * S, L.neckTopY - 0.085 * S, -0.068 * S],
            [0.064 * S, L.neckTopY - 0.175 * S, -0.048 * S]
        ];
        const silkCord = markNamedPart(makeMesh('biwa_silk_cord', makeTaperedTube(cordPts, 0.0065 * S, 12, 8, { capEnds: true }), matSilk));
        const knotGeo = makeLatheProfile([[0, 0], [0.015 * S, 0.006 * S], [0.017 * S, 0.016 * S], [0.012 * S, 0.024 * S], [0, 0.026 * S]], 10);
        const tasselKnot = makeMesh('biwa_tassel_knot', knotGeo, matBrass);
        tasselKnot.position.set(0.064 * S, L.neckTopY - 0.194 * S, -0.048 * S);
        const skirtGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.004 * S], [0.018 * S, 0.045 * S], [0.011 * S, 0.095 * S], [0, 0.102 * S]], 12);
        const tasselSkirt = markNamedPart(makeMesh('biwa_tassel_skirt', skirtGeo, matSilk));
        tasselSkirt.position.set(0.064 * S, L.neckTopY - 0.292 * S, -0.048 * S);
        biwaGroup.add(silkCord, tasselKnot, tasselSkirt);
        knotGeo.dispose();
        skirtGeo.dispose();
    }

    if (hasBachiAndStand) {
        const baseLower = markNamedPart(makeMesh('stand_base_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.standBaseW, 0.032 * S, L.standBaseD, 0.010 * S, 2, 2.4)), matStand));
        baseLower.position.set(0, 0.016 * S, 0);
        const baseUpper = makeMesh('stand_base_upper', makeRoundedBox(L.standBaseW - 0.044 * S, 0.024 * S, L.standBaseD - 0.044 * S, 0.008 * S, 2, 2.5), matStand);
        baseUpper.position.set(0, 0.044 * S, 0);
        const baseVelvet = makeMesh('stand_base_velvet_inlay', makeRoundedBox(L.standBaseW - 0.10 * S, 0.008 * S, L.standBaseD - 0.10 * S, 0.003 * S, 1, 2.5), matVelvet);
        baseVelvet.position.set(0, 0.056 * S, 0);
        const uplightBar = makeMesh('stand_stage_uplight', makeRoundedBox(L.standBaseW * 0.44, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false);
        uplightBar.position.set(0, 0.059 * S, L.standBaseD * 0.26);
        animGroup.add(baseLower, baseUpper, baseVelvet, uplightBar);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cap = makeMesh(`stand_corner_cap_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.5), matBrass);
                cap.position.set(sx * (L.standBaseW * 0.5 - 0.014 * S), 0.018 * S, sz * (L.standBaseD * 0.5 - 0.014 * S));
                animGroup.add(cap);
            }
        }

        const plaqueFrame = markNamedPart(makeMesh('stand_plaque_frame', makeRoundedBox(0.155 * S, 0.038 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass));
        mountOnBounds(plaqueFrame, baseLower, '+z', 0.003 * S, [0, 0.004 * S, 0], animGroup);
        mountSurfaceDecal('decal_stand_plaque', plaqueFrame, matPlaqueDecal, [0.138 * S, 0.030 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const cradleX = 0.114 * L.bodyFullness * S;
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.135 * S, 0.038 * S, 0.009 * S, 2, 2.4, 0.86));
        const padGeo = makeRoundedBox(0.040 * S, 0.032 * S, 0.048 * S, 0.011 * S, 2, 2.2);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pillar = markNamedPart(makeMesh(`stand_cradle_pillar_${tag}`, pillarGeo, matStand));
            pillar.position.set(sgn * cradleX, 0.105 * S, 0.006 * S);
            pillar.rotation.z = -sgn * 0.16;
            const pad = makeMesh(`stand_cradle_pad_${tag}`, padGeo, matVelvet);
            pad.position.set(sgn * (cradleX - 0.008 * S), 0.158 * S, 0.008 * S);
            pad.rotation.z = -sgn * 0.36;
            animGroup.add(pillar, pad);
        }
        pillarGeo.dispose();
        padGeo.dispose();

        makeStrutBetween('stand_cradle_stretcher', [-cradleX, 0.088 * S, 0.006 * S], [cradleX, 0.088 * S, 0.006 * S], 0.012 * S, matStand, { parent: animGroup, embed: 0.014 * S });

        const backPost = markNamedPart(makeMesh('stand_rear_spine', makeRoundedBox(0.040 * S, 0.62 * S, 0.034 * S, 0.010 * S, 2, 2.4, 0.78), matStand));
        backPost.position.set(0, 0.35 * S, -0.118 * S);
        backPost.rotation.x = 0.05;
        const backBrace = makeStrutBetween('stand_rear_brace', [0, 0.06 * S, -0.02 * S], [0, 0.24 * S, -0.115 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
        const neckArm = makeStrutBetween('stand_neck_support_arm', [0, 0.635 * S, -0.105 * S], [0, 0.655 * S, -0.055 * S], 0.013 * S, matStand, { parent: animGroup, embed: 0.014 * S });
        const neckYoke = makeMesh('stand_neck_yoke', makeRoundedBox(0.088 * S, 0.026 * S, 0.034 * S, 0.008 * S, 2, 2.3), matVelvet);
        neckYoke.position.set(0, 0.656 * S, -0.052 * S);
        animGroup.add(backPost, neckYoke);
        if (!backBrace || !neckArm) animGroup.updateMatrixWorld(true);

        const bachiGroup = markNamedPart(makeGroup('biwa_bachi_plectrum'));
        const bachiX = -L.standBaseW * 0.34;
        const bachiRest = makeMesh('stand_bachi_rest', makeRoundedBox(0.068 * S, 0.034 * S, 0.054 * S, 0.008 * S, 1, 2.5), matStand);
        bachiRest.position.set(bachiX, 0.068 * S, 0.045 * S);
        animGroup.add(bachiRest);

        bachiGroup.position.set(bachiX, 0.082 * S, 0.046 * S);
        bachiGroup.rotation.set(-0.24, 0.32, 0.14);
        const bachiPts = [
            [-0.014 * S, 0], [0.014 * S, 0],
            [0.024 * S, 0.095 * S], [0.098 * S, 0.185 * S],
            [0.088 * S, 0.198 * S], [-0.088 * S, 0.198 * S],
            [-0.098 * S, 0.185 * S], [-0.024 * S, 0.095 * S]
        ];
        const bachiBlade = markNamedPart(makeMesh('bachi_fan_blade', bakeConvexEdgeHighlight(makeBeveledExtrude(bachiPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 })), matIvory));
        const bachiGrip = makeMesh('bachi_handle_wrap', makeRoundedBox(0.032 * S, 0.068 * S, 0.022 * S, 0.007 * S, 2, 2.4), matSilk);
        bachiGrip.position.set(0, 0.036 * S, 0);
        const bachiEdge = makeMesh('bachi_tip_trim', makeRoundedBox(0.178 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
        bachiEdge.position.set(0, 0.194 * S, 0);
        bachiGroup.add(bachiBlade, bachiGrip, bachiEdge);
        animGroup.add(bachiGroup);
    } else {
        const plinthGeo = makeLatheProfile([
            [0, 0], [0.165 * S, 0], [0.168 * S, 0.018 * S],
            [0.145 * S, 0.036 * S], [0.132 * S, 0.048 * S], [0, 0.048 * S]
        ], 18);
        const compactPlinth = markNamedPart(makeMesh('plinth_compact_base', plinthGeo, matStand));
        const plinthRing = makeMesh('plinth_compact_ring', makeLatheProfile([[0, 0], [0.148 * S, 0], [0.148 * S, 0.008 * S], [0.134 * S, 0.008 * S], [0, 0.008 * S]], 18), matBrass);
        plinthRing.position.set(0, 0.034 * S, 0);
        const compactGlow = makeMesh('plinth_compact_glow', makeRoundedBox(0.11 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.5), matGlow, false);
        compactGlow.position.set(0, 0.050 * S, 0.095 * S);
        animGroup.add(compactPlinth, plinthRing, compactGlow);
        plinthGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `plinth_prong_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.068 * S, 0.038 * S, 0.008 * S],
                [sgn * 0.095 * L.bodyFullness * S, 0.135 * S, 0.006 * S],
                0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
            );
        }
        makeStrutBetween('plinth_back_rod', [0, 0.038 * S, -0.095 * S], [0, 0.34 * S, -0.072 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
    }

    addSocket('tabletop_center', animGroup, [0, hasBachiAndStand ? L.standBaseH : 0.048 * S, hasBachiAndStand ? L.standBaseD * 0.24 : 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('prop_anchor', biwaGroup, [0, L.bodyH * 0.45, L.boardFrontZ + 0.02 * S], [0, 0, 0], {
        provides: 'prop_small', accepts: ['vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_biwa_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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