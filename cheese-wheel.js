// Asset: cheese_wheel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan Cheese Wheel with sculpted cut wedge, Swiss eyes, dairy stamp, twine & wax seal, oak board, knife, and grape garnish.
export const meta = {
    id: 'cheese_wheel',
    name: 'Artisan Cheese Wheel',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['cheese', 'food', 'tavern', 'farmstead', 'culinary', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        cheeseStyle: { type: 'select', group: 'style', default: 'aged_cheddar', options: ['aged_cheddar', 'red_gouda', 'alpine_swiss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelHeight: { type: 'number', group: 'proportion', default: 0.15, min: 0.10, max: 0.21, step: 0.01 },
        cutStyle: { type: 'select', group: 'structure', default: 'sliced_wedge', options: ['sliced_wedge', 'whole_wheel', 'half_wheel'] },
        hasBoardAndKnife: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Artisan Cut Wheel',
            values: { cheeseStyle: 'aged_cheddar', accentColor: '', wheelHeight: 0.15, cutStyle: 'sliced_wedge', hasBoardAndKnife: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Wax Gouda',
            values: { cheeseStyle: 'red_gouda', accentColor: '', wheelHeight: 0.11, cutStyle: 'whole_wheel', hasBoardAndKnife: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Alpine Feast',
            values: { cheeseStyle: 'alpine_swiss', accentColor: '', wheelHeight: 0.20, cutStyle: 'sliced_wedge', hasBoardAndKnife: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Tavern Night Platter',
            values: { cheeseStyle: 'aged_cheddar', accentColor: '#FF9E2C', wheelHeight: 0.16, cutStyle: 'sliced_wedge', hasBoardAndKnife: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Half-Cut Market Wheel',
            values: { cheeseStyle: 'red_gouda', accentColor: '#C93B4B', wheelHeight: 0.14, cutStyle: 'half_wheel', hasBoardAndKnife: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rustic_sourdough_loaf', 'wooden_tavern_tankard', 'artisan_wine_bottle', 'berry_lattice_pie'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const cheeseStyle = pick(options.cheeseStyle, ['aged_cheddar', 'red_gouda', 'alpine_swiss'], 'aged_cheddar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelHeight = clamp(options.wheelHeight, 0.10, 0.21, 0.15);
    const cutStyle = pick(options.cutStyle, ['sliced_wedge', 'whole_wheel', 'half_wheel'], 'sliced_wedge');
    const hasBoardAndKnife = options.hasBoardAndKnife !== undefined ? Boolean(options.hasBoardAndKnife) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ cheeseStyle, accentColor, wheelHeight, cutStyle, hasBoardAndKnife, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        aged_cheddar: { paste: '#F5B83D', rind: '#C97A2B', rindRough: 0.78, eye: '#D48A1E', wax: '#B8323B', grape: '#5A2D6E', labelText: 'AGED CHEDDAR' },
        red_gouda: { paste: '#F7C948', rind: '#C6343E', rindRough: 0.24, eye: '#DC9E26', wax: '#D4A24C', grape: '#4A7C3A', labelText: 'ROYAL GOUDA' },
        alpine_swiss: { paste: '#F6E08A', rind: '#B88746', rindRough: 0.82, eye: '#D6B04C', wax: '#2F6FD6', grape: '#682F6B', labelText: 'ALPINE SWISS' }
    };
    const pal = PALETTES[cheeseStyle] || PALETTES.aged_cheddar;
    const waxHex = resolveHex(accentColor, pal.wax);
    const glowHex = resolveHex(accentColor, '#FF9E2C');

    const boardH = hasBoardAndKnife ? 0.026 * S : 0;
    const L = strictLayout({
        S,
        rWheel: 0.175 * S,
        wheelH: wheelHeight * S,
        boardH,
        rBoard: 0.265 * S,
        baseY: boardH,
        topY: boardH + wheelHeight * S,
        cutHalfRad: (29 * Math.PI) / 180,
        wedgeGap: 0.044 * S,
        rWax: 0.028 * S,
        rGrape: 0.019 * S
    });

    const matPaste = makeMat('mat_cheese_paste', 'organic_skin', {
        color: pal.paste, roughness: 0.36, metalness: 0.0, aoMode: 'warm'
    });
    const matRind = makeMat('mat_cheese_rind', 'primary_surface', {
        color: pal.rind, roughness: pal.rindRough, metalness: 0.02, microKind: 'leather'
    });
    const matEye = makeMat('mat_cheese_eye', 'organic_skin', {
        color: pal.eye, roughness: 0.24, metalness: 0.0, aoMode: 'warm'
    });
    const matWax = makeMat('mat_cheese_wax', 'cloth_accent', {
        color: waxHex, roughness: 0.16, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.18
    });
    const matWood = makeMat('mat_board_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_knife_handle', 'wood_natural', {
        color: '#6E4726', roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTwine = makeMat('mat_linen_twine', 'secondary_trim', {
        color: '#D9C39E', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matTag = makeMat('mat_parchment_tag', 'secondary_trim', {
        color: '#F2E5C9', roughness: 0.84, metalness: 0.0
    });
    const matGrape = makeMat('mat_garnish_grape', 'organic_skin', {
        color: pal.grape, roughness: 0.14, metalness: 0.04, clearcoat: 0.5, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matHerb = makeMat('mat_garnish_herb', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.76, metalness: 0.0, aoMode: 'warm'
    });
    const matPinGlow = makeMat('mat_marker_finial', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matLabel = makeCanvasDecal('mat_cheese_label', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#8B4A1E';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.42, r * 0.10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#5A3A22';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.095)}px Georgia, serif`;
        ctx.fillText('ARTISAN', cx, cy - r * 0.10, w * 0.68);
        ctx.font = `bold ${Math.round(w * 0.072)}px Georgia, serif`;
        ctx.fillText(pal.labelText, cx, cy + r * 0.12, w * 0.68);
        ctx.fillStyle = '#8B4A1E';
        ctx.font = `bold ${Math.round(w * 0.058)}px sans-serif`;
        ctx.fillText('AGED 24 MO', cx, cy + r * 0.36, w * 0.56);
    }, { size: 512, roughness: 0.74, metalness: 0.0, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.cheeseStyle] || PALETTES.aged_cheddar;
        const wHex = rHex(applied.accentColor, p.wax);
        const gHex = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_cheese_paste) matByName.mat_cheese_paste.color.set(p.paste);
        if (matByName.mat_cheese_rind) {
            matByName.mat_cheese_rind.color.set(p.rind);
            matByName.mat_cheese_rind.roughness = p.rindRough;
        }
        if (matByName.mat_cheese_eye) matByName.mat_cheese_eye.color.set(p.eye);
        if (matByName.mat_cheese_wax) matByName.mat_cheese_wax.color.set(wHex);
        if (matByName.mat_garnish_grape) matByName.mat_garnish_grape.color.set(p.grape);
        if (matByName.mat_marker_finial) {
            matByName.mat_marker_finial.color.set(gHex);
            setDayEmissive(matByName.mat_marker_finial, gHex, 0.15);
            setNightEmissive(matByName.mat_marker_finial, gHex, 1.35);
        }
    });

    const buildArcPts = (r, a0, a1, segs, includeCenter) => {
        const pts = [];
        if (includeCenter) pts.push([0, 0]);
        for (let i = 0; i <= segs; i++) {
            const a = a0 + (i / segs) * (a1 - a0);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const buildAnnularArcPts = (rIn, rOut, a0, a1, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const a = a0 + (i / segs) * (a1 - a0);
            pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = segs; i >= 0; i--) {
            const a = a0 + (i / segs) * (a1 - a0);
            pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        return pts;
    };

    const cheeseStage = makeGroup('cheese_stage');
    cheeseStage.position.set(hasBoardAndKnife ? -0.015 * S : 0, 0, hasBoardAndKnife ? -0.012 * S : 0);
    cheeseStage.rotation.y = -Math.PI * 0.30;
    animGroup.add(cheeseStage);

    let labelHost = null;
    let labelSize = L.rWheel * 0.88;
    let labelOffsetUV = [0, 0];

    if (cutStyle === 'whole_wheel') {
        const wheelGeo = makeLatheProfile([
            [0, L.baseY],
            [L.rWheel * 0.94, L.baseY],
            [L.rWheel * 1.02, L.baseY + L.wheelH * 0.18],
            [L.rWheel * 1.05, L.baseY + L.wheelH * 0.50],
            [L.rWheel * 1.02, L.baseY + L.wheelH * 0.82],
            [L.rWheel * 0.94, L.topY],
            [0, L.topY + 0.004 * S]
        ], 28);
        labelHost = markNamedPart(makeMesh('cheese_wheel_body', wheelGeo, matRind));
        cheeseStage.add(labelHost);
        wheelGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rWheel * 0.72, L.topY + 0.002 * S],
            [L.rWheel * 0.88, L.topY + 0.002 * S],
            [L.rWheel * 0.86, L.topY + 0.010 * S],
            [L.rWheel * 0.74, L.topY + 0.010 * S]
        ], 24));
        cheeseStage.add(makeMesh('cheese_top_crust_rim', rimGeo, matRind));
        rimGeo.dispose();

        labelSize = L.rWheel * 0.90;
        labelOffsetUV = [0, 0];
    } else {
        const a0 = cutStyle === 'half_wheel' ? Math.PI * 0.5 : L.cutHalfRad;
        const a1 = cutStyle === 'half_wheel' ? Math.PI * 1.5 : Math.PI * 2 - L.cutHalfRad;
        const segs = cutStyle === 'half_wheel' ? 18 : 26;
        const rindInsetAng = 0.035;

        const pastePts = buildArcPts(L.rWheel, a0, a1, segs, cutStyle === 'sliced_wedge');
        const pasteGeo = makeBeveledExtrude(pastePts, L.wheelH, 0.005 * S, {
            axis: 'y', cornerRadius: 0.005 * S, cornerSegments: 2, bevelSegments: 2
        });
        const pasteMesh = markNamedPart(makeMesh('cheese_paste_body', pasteGeo, matPaste));
        pasteMesh.position.y = L.baseY + L.wheelH * 0.5;
        cheeseStage.add(pasteMesh);
        pasteGeo.dispose();

        const rindWallPts = buildAnnularArcPts(L.rWheel - 0.005 * S, L.rWheel + 0.008 * S, a0 + rindInsetAng, a1 - rindInsetAng, segs);
        const rindWallGeo = makeBeveledExtrude(rindWallPts, L.wheelH - 0.014 * S, 0.004 * S, {
            axis: 'y', cornerRadius: 0.003 * S, cornerSegments: 1, bevelSegments: 2
        });
        const rindWallMesh = markNamedPart(makeMesh('cheese_rind_wall', rindWallGeo, matRind));
        rindWallMesh.position.y = L.baseY + L.wheelH * 0.5;
        cheeseStage.add(rindWallMesh);
        rindWallGeo.dispose();

        const rindTopPts = buildArcPts(L.rWheel + 0.006 * S, a0 + rindInsetAng, a1 - rindInsetAng, segs, cutStyle === 'sliced_wedge');
        if (cutStyle === 'sliced_wedge') rindTopPts[0] = [-0.010 * S, 0];
        const rindTopGeo = makeBeveledExtrude(rindTopPts, 0.010 * S, 0.003 * S, {
            axis: 'y', cornerRadius: 0.004 * S, cornerSegments: 1, bevelSegments: 2
        });
        labelHost = markNamedPart(makeMesh('cheese_rind_top', rindTopGeo, matRind));
        labelHost.position.y = L.topY + 0.004 * S;
        cheeseStage.add(labelHost);
        rindTopGeo.dispose();

        const eyeGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
        const addFaceEye = (name, x, y, z, rotY, sc) => {
            const eye = makeMesh(name, eyeGeo, matEye);
            eye.position.set(x, y, z);
            eye.rotation.y = rotY;
            eye.scale.set(sc, sc * 0.92, sc * 0.42);
            cheeseStage.add(eye);
        };

        if (cutStyle === 'sliced_wedge') {
            const cA = Math.cos(L.cutHalfRad), sA = Math.sin(L.cutHalfRad);
            addFaceEye('cheese_eye_main_1', cA * L.rWheel * 0.42, L.baseY + L.wheelH * 0.62, sA * L.rWheel * 0.42, -L.cutHalfRad, 1.15);
            addFaceEye('cheese_eye_main_2', cA * L.rWheel * 0.72, L.baseY + L.wheelH * 0.34, sA * L.rWheel * 0.72, -L.cutHalfRad, 0.82);
            addFaceEye('cheese_eye_main_3', cA * L.rWheel * 0.55, L.baseY + L.wheelH * 0.48, -sA * L.rWheel * 0.55, L.cutHalfRad, 1.05);
            addFaceEye('cheese_eye_main_4', cA * L.rWheel * 0.28, L.baseY + L.wheelH * 0.30, -sA * L.rWheel * 0.28, L.cutHalfRad, 0.76);

            const wedgeGroup = makeGroup('cheese_wedge_group');
            wedgeGroup.position.set(L.wedgeGap, 0, 0.014 * S);
            wedgeGroup.rotation.y = 0.22 + (rand() - 0.5) * 0.04;
            cheeseStage.add(wedgeGroup);

            const wAng = L.cutHalfRad * 0.90;
            const wPastePts = buildArcPts(L.rWheel * 0.98, -wAng, wAng, 10, true);
            const wPasteGeo = makeBeveledExtrude(wPastePts, L.wheelH, 0.004 * S, {
                axis: 'y', cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 2
            });
            const wPasteMesh = markNamedPart(makeMesh('cheese_cut_wedge_paste', wPasteGeo, matPaste));
            wPasteMesh.position.y = L.baseY + L.wheelH * 0.5;
            wedgeGroup.add(wPasteMesh);
            wPasteGeo.dispose();

            const wRindPts = buildAnnularArcPts(L.rWheel * 0.98 - 0.004 * S, L.rWheel * 0.98 + 0.007 * S, -wAng + 0.03, wAng - 0.03, 10);
            const wRindGeo = makeBeveledExtrude(wRindPts, L.wheelH - 0.012 * S, 0.003 * S, {
                axis: 'y', cornerRadius: 0.002 * S, cornerSegments: 1, bevelSegments: 2
            });
            const wRindMesh = makeMesh('cheese_cut_wedge_rind', wRindGeo, matRind);
            wRindMesh.position.y = L.baseY + L.wheelH * 0.5;
            wedgeGroup.add(wRindMesh);
            wRindGeo.dispose();

            const wTopPts = buildArcPts(L.rWheel * 0.98 + 0.005 * S, -wAng + 0.03, wAng - 0.03, 10, true);
            wTopPts[0] = [0.012 * S, 0];
            const wTopGeo = makeBeveledExtrude(wTopPts, 0.009 * S, 0.003 * S, {
                axis: 'y', cornerRadius: 0.003 * S, cornerSegments: 1, bevelSegments: 2
            });
            const wTopMesh = makeMesh('cheese_cut_wedge_top', wTopGeo, matRind);
            wTopMesh.position.y = L.topY + 0.004 * S;
            wedgeGroup.add(wTopMesh);
            wTopGeo.dispose();

            const wc = Math.cos(wAng), ws = Math.sin(wAng);
            for (const [idx, frac, yFrac, sgn, sc] of [
                [1, 0.52, 0.56, 1, 1.0],
                [2, 0.74, 0.34, 1, 0.75],
                [3, 0.44, 0.42, -1, 0.92]
            ]) {
                const wEye = makeMesh(`cheese_wedge_eye_${idx}`, eyeGeo, matEye);
                wEye.position.set(wc * L.rWheel * frac, L.baseY + L.wheelH * yFrac, sgn * ws * L.rWheel * frac);
                wEye.rotation.y = -sgn * wAng;
                wEye.scale.set(sc, sc * 0.92, sc * 0.42);
                wedgeGroup.add(wEye);
            }

            labelSize = L.rWheel * 0.68;
            labelOffsetUV = [-L.rWheel * 0.38, 0];
        } else {
            addFaceEye('cheese_eye_half_1', 0, L.baseY + L.wheelH * 0.62, -L.rWheel * 0.42, Math.PI * 0.5, 1.15);
            addFaceEye('cheese_eye_half_2', 0, L.baseY + L.wheelH * 0.36, 0.01 * S, Math.PI * 0.5, 1.28);
            addFaceEye('cheese_eye_half_3', 0, L.baseY + L.wheelH * 0.58, L.rWheel * 0.48, Math.PI * 0.5, 0.92);
            addFaceEye('cheese_eye_half_4', 0, L.baseY + L.wheelH * 0.28, L.rWheel * 0.26, Math.PI * 0.5, 0.72);
            labelSize = L.rWheel * 0.58;
            labelOffsetUV = [-L.rWheel * 0.46, 0];
        }
        eyeGeo.dispose();
    }

    mountSurfaceDecal('cheese_label_decal', labelHost, matLabel, [labelSize, labelSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: labelOffsetUV, parent: cheeseStage
    });

    const twineA0 = cutStyle === 'whole_wheel' ? 0 : (cutStyle === 'half_wheel' ? Math.PI * 0.54 : L.cutHalfRad + 0.05);
    const twineA1 = cutStyle === 'whole_wheel' ? Math.PI * 2 : (cutStyle === 'half_wheel' ? Math.PI * 1.46 : Math.PI * 2 - L.cutHalfRad - 0.05);
    const rTwine = L.rWheel + (cutStyle === 'whole_wheel' ? 0.010 * S : 0.011 * S);
    for (const [ti, yFrac] of [[1, 0.38], [2, 0.62]]) {
        const pts = [];
        const steps = 22;
        for (let i = 0; i <= steps; i++) {
            const a = twineA0 + (i / steps) * (twineA1 - twineA0);
            const wave = Math.sin(i * 1.3 + ti) * 0.002 * S;
            pts.push([Math.cos(a) * rTwine, L.baseY + L.wheelH * yFrac + wave, Math.sin(a) * rTwine]);
        }
        const tGeo = makeTaperedTube(pts, 0.0042 * S, 20, 6, { closed: cutStyle === 'whole_wheel' });
        cheeseStage.add(makeMesh(`cheese_twine_band_${ti}`, tGeo, matTwine));
        tGeo.dispose();
    }

    const knotAng = Math.PI * 1.15;
    const knotX = Math.cos(knotAng) * (rTwine + 0.004 * S);
    const knotZ = Math.sin(knotAng) * (rTwine + 0.004 * S);
    const knotY = L.baseY + L.wheelH * 0.50;
    const knotGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.9, scaleZ: 1.1, seed: 11 });
    const knotMesh = makeMesh('cheese_twine_knot', knotGeo, matTwine);
    knotMesh.position.set(knotX, knotY, knotZ);
    cheeseStage.add(knotMesh);
    knotGeo.dispose();

    const kxDir = Math.cos(knotAng), kzDir = Math.sin(knotAng);
    const tailPts1 = [
        [knotX, knotY, knotZ],
        [knotX + kxDir * 0.014 * S, knotY - 0.020 * S, knotZ + kzDir * 0.014 * S],
        [knotX + kxDir * 0.022 * S, knotY - 0.044 * S, knotZ + kzDir * 0.022 * S]
    ];
    const tailGeo1 = makeTaperedTube(tailPts1, [0.0038 * S, 0.0032 * S, 0.0024 * S], 8, 6);
    cheeseStage.add(makeMesh('cheese_twine_tail_l', tailGeo1, matTwine));
    tailGeo1.dispose();

    const tailPts2 = [
        [knotX, knotY, knotZ],
        [knotX + kxDir * 0.012 * S - kzDir * 0.012 * S, knotY - 0.018 * S, knotZ + kzDir * 0.012 * S + kxDir * 0.012 * S],
        [knotX + kxDir * 0.016 * S - kzDir * 0.020 * S, knotY - 0.036 * S, knotZ + kzDir * 0.016 * S + kxDir * 0.020 * S]
    ];
    const tailGeo2 = makeTaperedTube(tailPts2, [0.0038 * S, 0.0030 * S, 0.0022 * S], 8, 6);
    cheeseStage.add(makeMesh('cheese_twine_tail_r', tailGeo2, matTwine));
    tailGeo2.dispose();

    const tagGeo = makeRoundedBox(0.034 * S, 0.046 * S, 0.006 * S, 0.0025 * S, 1, 2.4);
    const tagMesh = markNamedPart(makeMesh('cheese_vintage_tag', tagGeo, matTag));
    tagMesh.position.set(knotX + kxDir * 0.020 * S, knotY - 0.044 * S, knotZ + kzDir * 0.020 * S);
    tagMesh.rotation.y = -knotAng + Math.PI * 0.5;
    tagMesh.rotation.z = 0.08;
    cheeseStage.add(tagMesh);
    tagGeo.dispose();

    const waxAng = Math.PI * 0.78;
    const waxX = Math.cos(waxAng) * (rTwine + 0.001 * S);
    const waxZ = Math.sin(waxAng) * (rTwine + 0.001 * S);
    const waxY = L.baseY + L.wheelH * 0.54;
    const waxGroup = makeGroup('cheese_wax_seal_group');
    waxGroup.position.set(waxX, waxY, waxZ);
    waxGroup.rotation.y = -waxAng + Math.PI * 0.5;
    cheeseStage.add(waxGroup);

    const waxBaseGeo = makeLatheProfile([
        [0, 0], [L.rWax, 0], [L.rWax * 1.06, 0.005 * S], [L.rWax * 0.88, 0.011 * S], [0, 0.011 * S]
    ], 16);
    const waxBaseMesh = markNamedPart(makeMesh('cheese_wax_seal_base', waxBaseGeo, matWax));
    waxBaseMesh.rotation.x = Math.PI * 0.5;
    waxGroup.add(waxBaseMesh);
    waxBaseGeo.dispose();

    const waxRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWax * 0.62, 0.009 * S], [L.rWax * 0.90, 0.009 * S],
        [L.rWax * 0.84, 0.016 * S], [L.rWax * 0.68, 0.016 * S]
    ], 16));
    const waxRimMesh = makeMesh('cheese_wax_seal_rim', waxRimGeo, matWax);
    waxRimMesh.rotation.x = Math.PI * 0.5;
    waxGroup.add(waxRimMesh);
    waxRimGeo.dispose();

    const dripGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.75, scaleY: 1.5, scaleZ: 0.65, seed: 23 });
    const drip1 = makeMesh('cheese_wax_drip_1', dripGeo, matWax);
    drip1.position.set(0.009 * S, -L.rWax * 0.85, 0.004 * S);
    waxGroup.add(drip1);
    const drip2 = makeMesh('cheese_wax_drip_2', dripGeo, matWax);
    drip2.position.set(-0.012 * S, -L.rWax * 0.72, 0.004 * S);
    drip2.scale.setScalar(0.76);
    waxGroup.add(drip2);
    dripGeo.dispose();

    const pinX = -L.rWheel * 0.42;
    const pinZ = -L.rWheel * 0.34;
    const pinBaseY = L.topY - 0.008 * S;
    const pinH = 0.074 * S;
    const pinShaftGeo = makeLatheProfile([
        [0, 0], [0.0032 * S, 0], [0.0036 * S, pinH], [0, pinH]
    ], 8);
    const pinShaft = makeMesh('cheese_marker_pin_shaft', pinShaftGeo, matBrass);
    pinShaft.position.set(pinX, pinBaseY, pinZ);
    pinShaft.rotation.z = 0.06;
    cheeseStage.add(pinShaft);
    pinShaftGeo.dispose();

    const pinFlagGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.005 * S, 0.002 * S, 1, 2.3);
    const pinFlag = markNamedPart(makeMesh('cheese_marker_flag', pinFlagGeo, matTag));
    pinFlag.position.set(pinX + 0.022 * S, pinBaseY + pinH * 0.64, pinZ);
    pinFlag.rotation.y = 0.25;
    cheeseStage.add(pinFlag);
    pinFlagGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.010 * S, 12, 10);
    const finialMesh = markNamedPart(makeMesh('cheese_marker_finial', finialGeo, matPinGlow, false));
    finialMesh.position.set(pinX - 0.004 * S, pinBaseY + pinH + 0.007 * S, pinZ);
    cheeseStage.add(finialMesh);
    finialGeo.dispose();

    if (hasBoardAndKnife) {
        const boardGeo = makeLatheProfile([
            [0, 0],
            [L.rBoard * 0.96, 0],
            [L.rBoard, L.boardH * 0.32],
            [L.rBoard, L.boardH * 0.72],
            [L.rBoard * 0.95, L.boardH],
            [0, L.boardH]
        ], 32);
        animGroup.add(markNamedPart(makeMesh('cheese_board_base', boardGeo, matWood)));
        boardGeo.dispose();

        const grooveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBoard * 0.84, L.boardH - 0.002 * S],
            [L.rBoard * 0.90, L.boardH - 0.002 * S],
            [L.rBoard * 0.89, L.boardH + 0.004 * S],
            [L.rBoard * 0.85, L.boardH + 0.004 * S]
        ], 28));
        animGroup.add(makeMesh('cheese_board_rim', grooveGeo, matWoodDark));
        grooveGeo.dispose();

        const handlePts = [
            [-0.036 * S, -0.055 * S],
            [0.036 * S, -0.055 * S],
            [0.044 * S, 0.055 * S],
            [-0.044 * S, 0.055 * S]
        ];
        const handleGeo = makeBeveledExtrude(handlePts, L.boardH * 0.88, 0.005 * S, {
            axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
        });
        const handleMesh = markNamedPart(makeMesh('cheese_board_handle', handleGeo, matWood));
        handleMesh.position.set(-L.rBoard * 0.78, L.boardH * 0.5, -L.rBoard * 0.74);
        handleMesh.rotation.y = Math.PI * 0.25;
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.008 * S, 0], [0.016 * S, 0], [0.016 * S, L.boardH + 0.004 * S], [0.008 * S, L.boardH + 0.004 * S]
        ], 14));
        const grommetMesh = makeMesh('cheese_board_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(-L.rBoard * 0.92, -0.001 * S, -L.rBoard * 0.88);
        animGroup.add(grommetMesh);
        grommetGeo.dispose();

        const knifeGroup = makeGroup('cheese_knife_group');
        knifeGroup.position.set(-0.145 * S, L.boardH + 0.009 * S, 0.142 * S);
        knifeGroup.rotation.y = 0.58;
        animGroup.add(knifeGroup);

        const bladePts = [
            [-0.068 * S, -0.014 * S],
            [0.042 * S, -0.014 * S],
            [0.058 * S, -0.004 * S],
            [0.046 * S, 0.016 * S],
            [-0.068 * S, 0.012 * S]
        ];
        const bladeGeo = makeBeveledExtrude(bladePts, 0.004 * S, 0.0014 * S, {
            axis: 'y', cornerRadius: 0.003 * S, cornerSegments: 2, bevelSegments: 2
        });
        const bladeMesh = markNamedPart(makeMesh('cheese_knife_blade', bladeGeo, matSteel));
        bladeMesh.position.set(0.036 * S, 0, 0);
        knifeGroup.add(bladeMesh);
        bladeGeo.dispose();

        const bolsterGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
        const bolsterMesh = makeMesh('cheese_knife_bolster', bolsterGeo, matBrass);
        bolsterMesh.position.set(-0.034 * S, 0, 0);
        knifeGroup.add(bolsterMesh);
        bolsterGeo.dispose();

        const kHandleGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.024 * S, 0.007 * S, 2, 2.5);
        const kHandleMesh = markNamedPart(makeMesh('cheese_knife_handle', kHandleGeo, matWoodDark));
        kHandleMesh.position.set(-0.080 * S, 0.001 * S, 0);
        knifeGroup.add(kHandleMesh);
        kHandleGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0036 * S, 8, 6);
        for (const [ri, rx] of [[1, -0.064], [2, -0.096]]) {
            const riv = makeMesh(`cheese_knife_rivet_${ri}`, rivetGeo, matBrass);
            riv.position.set(rx * S, 0.009 * S, 0);
            knifeGroup.add(riv);
        }
        rivetGeo.dispose();

        const grapeGroup = makeGroup('cheese_garnish_grapes');
        grapeGroup.position.set(0.168 * S, L.boardH, -0.118 * S);
        animGroup.add(grapeGroup);

        const grapeGeo = makeSmoothBlob(L.rGrape, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 37 });
        const grapeOffsets = [
            [0.000, 0.017, 0.000, 1.00],
            [0.026, 0.016, 0.014, 0.94],
            [-0.022, 0.016, 0.022, 0.92],
            [0.012, 0.015, -0.024, 0.88],
            [-0.018, 0.015, -0.014, 0.90],
            [0.004, 0.036, 0.004, 0.92]
        ];
        for (let i = 0; i < grapeOffsets.length; i++) {
            const [gx, gy, gz, gs] = grapeOffsets[i];
            const gMesh = makeMesh(`garnish_grape_${i + 1}`, grapeGeo, matGrape);
            gMesh.position.set(gx * S, gy * S, gz * S);
            gMesh.scale.setScalar(gs);
            gMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            grapeGroup.add(gMesh);
        }
        grapeGeo.dispose();

        const stemGeo = makeTaperedTube([
            [0, 0.020 * S, 0],
            [-0.008 * S, 0.048 * S, -0.006 * S],
            [-0.022 * S, 0.062 * S, -0.016 * S]
        ], [0.0036 * S, 0.0030 * S, 0.0022 * S], 8, 6);
        grapeGroup.add(makeMesh('garnish_grape_stem', stemGeo, matHerb));
        stemGeo.dispose();

        const leafGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.45, scaleY: 0.28, scaleZ: 0.85, seed: 51 });
        for (const [li, lx, lz, ry] of [[1, -0.032, 0.024, 0.65], [2, 0.032, -0.024, -0.85]]) {
            const leaf = makeMesh(`garnish_herb_leaf_${li}`, leafGeo, matHerb);
            leaf.position.set(lx * S, 0.008 * S, lz * S);
            leaf.rotation.set(0.12, ry, 0.08);
            grapeGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.wheelH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cheese_wheel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}