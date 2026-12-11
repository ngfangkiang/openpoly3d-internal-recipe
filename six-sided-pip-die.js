// Asset: six_sided_pip_die | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Six-sided tabletop pip die with recessed face frames, sculpted brass pip bezels,
// hero Ace medallion emblem, and optional octagonal velvet rolling coaster.

export const meta = {
    id: 'six_sided_pip_die',
    name: 'Six-Sided Pip Die',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_die', 'tabletop_prop'],
    sceneTags: ['die', 'dice', 'd6', 'pip', 'boardgame', 'tabletop', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_classic', options: ['ivory_classic', 'crimson_casino', 'obsidian_gold', 'emerald_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cornerRoundness: { type: 'number', group: 'proportion', default: 0.16, min: 0.08, max: 0.24, step: 0.02 },
        hasCornerTrim: { type: 'boolean', group: 'structure', default: true },
        hasDisplayTray: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Heirloom Die', values: { colorway: 'ivory_classic', accentColor: '', cornerRoundness: 0.16, hasCornerTrim: true, hasDisplayTray: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sharp Casino Die', values: { colorway: 'crimson_casino', accentColor: '', cornerRoundness: 0.08, hasCornerTrim: false, hasDisplayTray: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Obsidian Showcase', values: { colorway: 'obsidian_gold', accentColor: '', cornerRoundness: 0.20, hasCornerTrim: true, hasDisplayTray: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Arcane Luminous Die', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', cornerRoundness: 0.14, hasCornerTrim: true, hasDisplayTray: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Velvet Coaster', values: { colorway: 'emerald_jade', accentColor: '#FF9E2C', cornerRoundness: 0.22, hasCornerTrim: false, hasDisplayTray: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['tabletop_dice_cup', 'wooden_chess_king', 'velvet_dice_tray', 'polyhedral_d20_die'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions,
        finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_classic', 'crimson_casino', 'obsidian_gold', 'emerald_jade'], 'ivory_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cornerRoundness = clamp(options.cornerRoundness, 0.08, 0.24, 0.16);
    const hasCornerTrim = options.hasCornerTrim !== undefined ? Boolean(options.hasCornerTrim) : true;
    const hasDisplayTray = options.hasDisplayTray !== undefined ? Boolean(options.hasDisplayTray) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, cornerRoundness, hasCornerTrim, hasDisplayTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        ivory_classic: { body: '#F4ECE0', face: '#E6DAC8', metal: '#D4A24C', pip: '#C93B4B', ace: '#C93B4B', wood: '#6E4726', velvet: '#2E6F40' },
        crimson_casino: { body: '#B8293A', face: '#961F2E', metal: '#D8DEE6', pip: '#FFF6E5', ace: '#FFD166', wood: '#5A3A22', velvet: '#1F4E3D' },
        obsidian_gold: { body: '#2A2E38', face: '#1E222B', metal: '#E0B24C', pip: '#FF9E2C', ace: '#FF9E2C', wood: '#4A3120', velvet: '#5E1E2B' },
        emerald_jade: { body: '#2B7A5B', face: '#216148', metal: '#D4A24C', pip: '#FFF6E5', ace: '#FF9E2C', wood: '#7A5130', velvet: '#28364A' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_classic;
    const pipHex = resolveHex(accentColor, pal.pip);
    const aceHex = resolveHex(accentColor, pal.ace);

    const dieSize = 0.38 * S;
    const halfDie = dieSize * 0.5;
    const rCorner = dieSize * cornerRoundness;
    const panelThick = 0.026 * S;
    const recessD = 0.008 * S;
    const faceSpan = dieSize - rCorner * 2.08;
    const trayH = 0.046 * S;
    const trayFloorY = 0.022 * S;
    const dieHalfOuter = halfDie + 0.016 * S;

    const L = strictLayout({
        S,
        dieSize,
        halfDie,
        rCorner,
        panelThick,
        recessD,
        faceBorder: 0.016 * S,
        faceBevel: 0.004 * S,
        faceSpan,
        panelCenterOff: halfDie + 0.003 * S,
        recessFloorOff: halfDie + 0.008 * S,
        pipSpread: faceSpan * 0.275,
        rPip: 0.027 * S,
        rAce: 0.042 * S,
        rCornerCap: Math.max(0.024 * S, rCorner * 0.62),
        cornerCapOff: halfDie - rCorner * 0.34,
        rTrayOuter: dieSize * 0.86,
        rTrayInner: dieSize * 0.72,
        trayH,
        trayFloorY,
        rStud: 0.011 * S,
        dieHalfOuter,
        dieCenterY: hasDisplayTray ? trayFloorY + dieHalfOuter - 0.004 * S : dieHalfOuter
    });

    const matBody = makeMat('mat_die_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04,
        hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22,
        microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matFace = makeMat('mat_die_face', 'secondary_trim', {
        color: pal.face, roughness: 0.66, metalness: 0.03
    });
    const matMetal = makeMat('mat_die_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPip = makeMat('mat_die_pip', 'emissive_core', {
        color: pipHex, roughness: 0.12, metalness: 0.14,
        emissive: pipHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: pipHex, dayEmissiveIntensity: 0.08,
        nightEmissive: pipHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matAce = makeMat('mat_die_ace', 'emissive_core', {
        color: aceHex, roughness: 0.10, metalness: 0.16,
        emissive: aceHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: aceHex, dayEmissiveIntensity: 0.12,
        nightEmissive: aceHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matTrayWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matTrayVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });

    const matAceDecal = makeCanvasDecal('mat_ace_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFE4A3';
        ctx.beginPath();
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI) / 6 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.62 : r * 0.28;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1', cx, cy + w * 0.01, w * 0.36);
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.35,
        dayEmissive: '#FFE4A3', dayEmissiveIntensity: 0.06,
        nightEmissive: aceHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_classic;
        const pHex = rHex(applied.accentColor, p.pip);
        const aHex = rHex(applied.accentColor, p.ace);
        if (matByName.mat_die_body) matByName.mat_die_body.color.set(p.body);
        if (matByName.mat_die_face) matByName.mat_die_face.color.set(p.face);
        if (matByName.mat_die_metal) matByName.mat_die_metal.color.set(p.metal);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
        if (matByName.mat_die_pip) {
            matByName.mat_die_pip.color.set(pHex);
            setDayEmissive(matByName.mat_die_pip, pHex, 0.08);
            setNightEmissive(matByName.mat_die_pip, pHex, 1.35);
        }
        if (matByName.mat_die_ace) {
            matByName.mat_die_ace.color.set(aHex);
            setDayEmissive(matByName.mat_die_ace, aHex, 0.12);
            setNightEmissive(matByName.mat_die_ace, aHex, 1.45);
        }
        if (matByName.mat_ace_emblem_decal) {
            setDayEmissive(matByName.mat_ace_emblem_decal, '#FFE4A3', 0.06);
            setNightEmissive(matByName.mat_ace_emblem_decal, aHex, 0.95);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.dieCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['x', 'y', 'z'], limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
    });

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dieSize, L.dieSize, L.dieSize, L.rCorner, 3, 2.35));
    corePivot.add(markNamedPart(makeMesh('die_core_body', bodyGeo, matBody)));
    bodyGeo.dispose();

    const FACES = [
        { key: 'ace_1', face: '+y', normal: [0, 1, 0], uAxis: [1, 0, 0], vAxis: [0, 0, 1], rot: [0, 0, 0], coords: [[0, 0]] },
        { key: 'six_6', face: '-y', normal: [0, -1, 0], uAxis: [1, 0, 0], vAxis: [0, 0, 1], rot: [Math.PI, 0, 0], coords: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] },
        { key: 'two_2', face: '+z', normal: [0, 0, 1], uAxis: [1, 0, 0], vAxis: [0, 1, 0], rot: [Math.PI * 0.5, 0, 0], coords: [[-1, 1], [1, -1]] },
        { key: 'five_5', face: '-z', normal: [0, 0, -1], uAxis: [1, 0, 0], vAxis: [0, 1, 0], rot: [-Math.PI * 0.5, 0, 0], coords: [[-1, -1], [-1, 1], [0, 0], [1, -1], [1, 1]] },
        { key: 'three_3', face: '+x', normal: [1, 0, 0], uAxis: [0, 0, 1], vAxis: [0, 1, 0], rot: [0, 0, -Math.PI * 0.5], coords: [[-1, 1], [0, 0], [1, -1]] },
        { key: 'four_4', face: '-x', normal: [-1, 0, 0], uAxis: [0, 0, 1], vAxis: [0, 1, 0], rot: [0, 0, Math.PI * 0.5], coords: [[-1, -1], [-1, 1], [1, -1], [1, 1]] }
    ];

    const pipDomeGeo = new THREE.SphereGeometry(L.rPip, 10, 8);
    pipDomeGeo.scale(1, 0.52, 1);

    const pipBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPip * 0.86, -0.006 * S], [L.rPip * 1.24, -0.006 * S],
        [L.rPip * 1.26, 0.004 * S], [L.rPip * 1.02, 0.007 * S],
        [L.rPip * 0.86, 0.003 * S]
    ], 10));

    const aceMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rAce * 1.05, -0.006 * S],
        [L.rAce * 1.02, 0.005 * S], [L.rAce * 0.84, 0.011 * S],
        [0, 0.011 * S]
    ], 16));

    const aceBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rAce * 0.96, -0.006 * S], [L.rAce * 1.30, -0.006 * S],
        [L.rAce * 1.32, 0.005 * S], [L.rAce * 1.10, 0.009 * S],
        [L.rAce * 0.96, 0.004 * S]
    ], 16));

    let aceMedallionMesh = null;

    for (const f of FACES) {
        const isX = f.face === '+x' || f.face === '-x';
        const isY = f.face === '+y' || f.face === '-y';
        const pw = isX ? L.panelThick : L.faceSpan;
        const ph = isY ? L.panelThick : L.faceSpan;
        const pd = (!isX && !isY) ? L.panelThick : L.faceSpan;

        const faceGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            pw, ph, pd, L.faceBorder, L.recessD, L.faceBevel, { upAxis: f.face }
        ));
        const faceMesh = makeMesh(`die_face_${f.key}`, faceGeo, matFace);
        faceMesh.position.set(
            f.normal[0] * L.panelCenterOff,
            f.normal[1] * L.panelCenterOff,
            f.normal[2] * L.panelCenterOff
        );
        corePivot.add(markNamedPart(faceMesh));
        faceGeo.dispose();

        for (let pi = 0; pi < f.coords.length; pi++) {
            const [cu, cv] = f.coords[pi];
            const px = f.normal[0] * L.recessFloorOff + f.uAxis[0] * cu * L.pipSpread + f.vAxis[0] * cv * L.pipSpread;
            const py = f.normal[1] * L.recessFloorOff + f.uAxis[1] * cu * L.pipSpread + f.vAxis[1] * cv * L.pipSpread;
            const pz = f.normal[2] * L.recessFloorOff + f.uAxis[2] * cu * L.pipSpread + f.vAxis[2] * cv * L.pipSpread;

            if (f.key === 'ace_1') {
                aceMedallionMesh = makeMesh('die_pip_ace_1', aceMedallionGeo, matAce);
                aceMedallionMesh.position.set(px, py, pz);
                corePivot.add(markNamedPart(aceMedallionMesh));

                const aceRing = makeMesh('die_ace_bezel', aceBezelGeo, matMetal);
                aceRing.position.set(px, py, pz);
                corePivot.add(aceRing);
            } else {
                const pip = makeMesh(`die_pip_${f.key}_${pi + 1}`, pipDomeGeo, matPip);
                pip.position.set(px, py, pz);
                pip.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
                corePivot.add(pip);

                if (hasCornerTrim) {
                    const ring = makeMesh(`die_bezel_${f.key}_${pi + 1}`, pipBezelGeo, matMetal);
                    ring.position.set(px, py, pz);
                    ring.rotation.set(f.rot[0], f.rot[1], f.rot[2]);
                    corePivot.add(ring);
                }
            }
        }
    }

    pipDomeGeo.dispose();
    pipBezelGeo.dispose();
    aceMedallionGeo.dispose();
    aceBezelGeo.dispose();

    if (aceMedallionMesh) {
        const decalD = L.rAce * 1.44;
        mountSurfaceDecal('die_ace_emblem', aceMedallionMesh, matAceDecal, [decalD, decalD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: corePivot
        });
    }

    if (hasCornerTrim) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.rCornerCap * 1.65, L.rCornerCap * 1.65, L.rCornerCap * 1.65, L.rCornerCap * 0.45, 2, 2.4
        ));
        let ci = 0;
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    ci++;
                    const cap = makeMesh(`die_corner_cap_${ci}`, capGeo, matMetal);
                    cap.position.set(sx * L.cornerCapOff, sy * L.cornerCapOff, sz * L.cornerCapOff);
                    corePivot.add(cap);
                }
            }
        }
        capGeo.dispose();
    }

    if (hasDisplayTray) {
        const trayGroup = makeGroup('die_display_tray');
        animGroup.add(trayGroup);

        const octOuter = [];
        const octInner = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 + Math.PI / 8;
            octOuter.push([Math.cos(ang) * L.rTrayOuter, Math.sin(ang) * L.rTrayOuter]);
            octInner.push([Math.cos(ang) * L.rTrayInner, Math.sin(ang) * L.rTrayInner]);
        }

        const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octOuter, L.trayH, 0.006 * S, {
            axis: 'y', holes: [octInner], bevelSegments: 2
        }));
        const rimMesh = makeMesh('tray_octagonal_rim', rimGeo, matTrayWood);
        rimMesh.position.set(0, L.trayH * 0.5, 0);
        trayGroup.add(markNamedPart(rimMesh));
        rimGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0], [L.rTrayOuter * 0.94, 0], [L.rTrayOuter * 0.94, L.trayFloorY], [0, L.trayFloorY]
        ], 8);
        baseGeo.rotateY(Math.PI / 8);
        trayGroup.add(markNamedPart(makeMesh('tray_velvet_liner', baseGeo, matTrayVelvet)));
        baseGeo.dispose();

        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 + Math.PI / 8;
            const rMid = (L.rTrayOuter + L.rTrayInner) * 0.5;
            const stud = makeMesh(`tray_corner_stud_${i + 1}`, studGeo, matMetal);
            stud.position.set(Math.cos(ang) * rMid, L.trayH + 0.002 * S, Math.sin(ang) * rMid);
            stud.scale.set(1, 0.65, 1);
            trayGroup.add(stud);
        }
        studGeo.dispose();

        addAutoCollider(trayGroup, { name: 'col_die_tray', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_die_body', type: 'box', parentNode: corePivot, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}