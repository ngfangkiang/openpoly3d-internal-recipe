// Asset: vanity_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated tri-fold / Hollywood vanity table with sliding drawers and tabletop accessories

export const meta = {
    id: 'vanity_table',
    name: 'Vanity Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['vanity_dressing', 'openable_drawer', 'tiltable_mirror', 'surface_placement'],
    sceneTags: ['vanity', 'dressing_table', 'bedroom', 'furniture', 'interior', 'mirror', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_brass', options: ['cream_brass', 'walnut_gold', 'blush_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.10 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cream Tri-Fold Vanity', values: { colorway: 'cream_brass', accentColor: '', widthSpan: 1.12, hasSideWings: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rose Hollywood', values: { colorway: 'blush_rose', accentColor: '', widthSpan: 0.92, hasSideWings: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Walnut Dressing', values: { colorway: 'walnut_gold', accentColor: '', widthSpan: 1.32, hasSideWings: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Glow Vanity', values: { colorway: 'cream_brass', accentColor: '#FFCE73', widthSpan: 1.12, hasSideWings: false, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Tri-Fold Open', values: { colorway: 'walnut_gold', accentColor: '#FFB3C6', widthSpan: 1.22, hasSideWings: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vanity_stool', 'bedside_nightstand', 'wardrobe_armoire', 'floor_standing_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_brass', 'walnut_gold', 'blush_rose'], 'cream_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.92, 1.32, 1.12);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideWings, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cream_brass: { body: '#F4EDE0', trim: '#DFD2BC', brass: '#D4A24C', velvet: '#C47B86', liquid: '#F2A65A', glow: '#FFE2A8' },
        walnut_gold: { body: '#7A4F2B', trim: '#59371D', brass: '#DCAA4E', velvet: '#2F5E4E', liquid: '#E88D4F', glow: '#FFBE6B' },
        blush_rose: { body: '#EED4D8', trim: '#D6AEB6', brass: '#D8A97C', velvet: '#8C4A5E', liquid: '#E8759C', glow: '#FFE0EC' }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.54 * S;
    const deskH = 0.76 * S;
    const topThick = 0.044 * S;
    const apronH = 0.132 * S;
    const hutchW = deskW * 0.86;
    const hutchH = 0.105 * S;
    const hutchD = 0.155 * S;
    const centerDrawerW = deskW * 0.42;
    const sideDrawerW = (deskW - centerDrawerW - 0.22 * S) * 0.5;

    const L = strictLayout({
        S, deskW, deskD, deskH, topThick, apronH,
        legH: deskH - topThick + 0.014 * S,
        legInsetX: 0.072 * S,
        legInsetZ: 0.072 * S,
        apronY: deskH - topThick - apronH * 0.5 + 0.008 * S,
        centerDrawerW,
        sideDrawerW,
        drawerH: apronH - 0.024 * S,
        drawerD: deskD - 0.11 * S,
        drawerStroke: 0.24 * S,
        sideDrawerStroke: 0.18 * S,
        hutchW, hutchH, hutchD,
        hutchZ: -deskD * 0.5 + hutchD * 0.5 + 0.022 * S,
        mirrorBaseY: deskH + hutchH,
        centerMirrorW: hasSideWings ? deskW * 0.42 : deskW * 0.48,
        centerMirrorH: hasSideWings ? 0.56 * S : 0.54 * S,
        wingMirrorW: deskW * 0.205,
        wingMirrorH: 0.48 * S,
        mirrorThick: 0.032 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matBody = makeMat('mat_vanity_body', 'wood_natural', {
        color: pal.body, roughness: 0.70, metalness: 0.02,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_vanity_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_vanity_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_vanity_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMirror = makeMat('mat_vanity_mirror', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.08, metalness: 0.44, hdrMetalness: 0.92,
        clearcoat: 0.85, clearcoatRoughness: 0.06
    });
    const matGlass = makeMat('mat_vanity_glass', 'glass_clear', {
        color: '#EEF8FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLiquid = makeMat('mat_vanity_liquid', 'secondary_trim', {
        color: pal.liquid, roughness: 0.18, metalness: 0.06
    });
    const matGlow = makeMat('mat_vanity_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const paletteDecalMat = makeCanvasDecal('mat_vanity_palette_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2C2629';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const shades = ['#F3C6B8', '#E498A5', '#C46C7E', '#8E485B', '#E8B878', '#C88958'];
        const cols = 3, rows = 2;
        const padX = 28, padY = 28;
        const cellW = (w - padX * 2) / cols;
        const cellH = (h - padY * 2) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cx = padX + cellW * (c + 0.5);
                const cy = padY + cellH * (r + 0.5);
                const rad = Math.min(cellW, cellH) * 0.36;
                ctx.beginPath();
                ctx.arc(cx, cy, rad + 3, 0, Math.PI * 2);
                ctx.fillStyle = '#D4A24C';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(cx, cy, rad, 0, Math.PI * 2);
                ctx.fillStyle = shades[r * cols + c];
                ctx.fill();
                ctx.beginPath();
                ctx.arc(cx - rad * 0.28, cy - rad * 0.28, rad * 0.22, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,255,0.28)';
                ctx.fill();
            }
        }
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vanity_body) matByName.mat_vanity_body.color.set(p.body);
        if (matByName.mat_vanity_trim) matByName.mat_vanity_trim.color.set(p.trim);
        if (matByName.mat_vanity_brass) matByName.mat_vanity_brass.color.set(p.brass);
        if (matByName.mat_vanity_velvet) matByName.mat_vanity_velvet.color.set(p.velvet);
        if (matByName.mat_vanity_liquid) matByName.mat_vanity_liquid.color.set(p.liquid);
        if (matByName.mat_vanity_glow) {
            matByName.mat_vanity_glow.color.set(g);
            setDayEmissive(matByName.mat_vanity_glow, g, 0.22);
            setNightEmissive(matByName.mat_vanity_glow, g, 1.45);
        }
    });

    // Primary tabletop + under-bevel trim molding
    const tabletop = markNamedPart(makeMesh('vanity_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.smoothness)), matBody));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const topTrim = makeMesh('vanity_top_trim', makeRoundedBox(L.deskW - 0.024 * S, 0.016 * S, L.deskD - 0.024 * S, 0.006 * S, 1, 2.5), matTrim);
    topTrim.position.set(0, L.deskH - L.topThick - 0.004 * S, 0);
    animGroup.add(topTrim);

    // Continuous apron carcass (rear recessed panel + left/right aprons + bottom drawer rail + dividers)
    const apronBack = markNamedPart(makeMesh('vanity_apron_back', makeRecessedPanel(L.deskW - 0.11 * S, L.apronH, 0.036 * S, 0.024 * S, 0.016 * S, 0.005 * S), matBody));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.deskD * 0.5 + 0.056 * S);
    animGroup.add(apronBack);

    const apronFloor = makeMesh('vanity_apron_bottom', makeRoundedBox(L.deskW - 0.12 * S, 0.020 * S, L.deskD - 0.11 * S, 0.006 * S, 1, 2.5), matTrim);
    apronFloor.position.set(0, L.apronY - L.apronH * 0.5 + 0.010 * S, 0);
    animGroup.add(apronFloor);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`vanity_apron_side_${tag}`, makeRecessedPanel(0.034 * S, L.apronH, L.deskD - 0.12 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
        sideApron.position.set(sgn * (L.deskW * 0.5 - 0.068 * S), L.apronY, 0);
        animGroup.add(sideApron);

        const divider = makeMesh(`vanity_drawer_divider_${tag}`, makeRoundedBox(0.022 * S, L.apronH - 0.012 * S, L.deskD - 0.12 * S, 0.005 * S, 1, 2.5), matTrim);
        divider.position.set(sgn * (L.centerDrawerW * 0.5 + 0.016 * S), L.apronY, 0.004 * S);
        animGroup.add(divider);
    }

    // 4 turned tapered legs with brass ferrules, upper collars, and side/rear stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.018 * S, 0.055 * S], [0.024 * S, L.legH * 0.55],
        [0.032 * S, L.legH * 0.86], [0.036 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0165 * S, 0], [0.020 * S, 0.062 * S], [0.018 * S, 0.066 * S], [0, 0.066 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.035 * S, 0], [0.038 * S, 0.016 * S], [0.035 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);

    const legX = L.deskW * 0.5 - L.legInsetX;
    const legZ = L.deskD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * legX;
            const pz = sz * legZ;
            const leg = markNamedPart(makeMesh(`vanity_leg_${tag}`, legGeo, matBody));
            leg.position.set(px, 0, pz);
            const fer = makeMesh(`vanity_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(px, 0, pz);
            const col = makeMesh(`vanity_leg_collar_${tag}`, collarGeo, matBrass);
            col.position.set(px, L.apronY - L.apronH * 0.5 - 0.018 * S, pz);
            animGroup.add(leg, fer, col);
        }
        makeStrutBetween(
            `vanity_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.16 * S, -legZ],
            [sx * legX, 0.16 * S, legZ],
            0.012 * S, matTrim, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'vanity_rear_stretcher',
        [-legX, 0.16 * S, -legZ],
        [legX, 0.16 * S, -legZ],
        0.013 * S, matTrim, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();

    // Articulated sliding drawers (center + left + right) with upward-opening cavities
    const buildDrawer = (namePrefix, xPos, dW, stroke, openFactor, twinKnobs) => {
        const pivot = markNamedPart(mountPivotAtLocal(`${namePrefix}_pivot`, animGroup, [xPos, L.apronY + 0.004 * S, L.deskD * 0.5 - 0.048 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, stroke] }, defaultOpenRatio: openAmount * openFactor
        }));
        const off = makeOffsetGroup(pivot, `${namePrefix}_offset`, { pos: [0, 0, openAmount * openFactor * stroke] });
        const box = makeMesh(`${namePrefix}_box`, makeRecessedPanel(dW - 0.012 * S, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matTrim);
        box.position.set(0, 0, -L.drawerD * 0.5);
        const liner = makeMesh(`${namePrefix}_velvet_liner`, makeRoundedBox(dW - 0.056 * S, 0.010 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.5), matVelvet);
        liner.position.set(0, -L.drawerH * 0.32, -L.drawerD * 0.5);
        const front = makeMesh(`${namePrefix}_front`, bakeConvexEdgeHighlight(makeRoundedBox(dW + 0.006 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, 2.4)), matBody);
        front.position.set(0, 0, 0.008 * S);
        const trimBand = makeMesh(`${namePrefix}_trim`, makeRoundedBox(dW - 0.022 * S, L.drawerH - 0.022 * S, 0.008 * S, 0.004 * S, 1, 2.5), matTrim);
        trimBand.position.set(0, 0, 0.019 * S);
        off.add(box, liner, front, trimBand);

        const knobOffsets = twinKnobs ? [-dW * 0.24, dW * 0.24] : [0];
        const knobGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.008 * S, 0.012 * S], [0.016 * S, 0.020 * S], [0.014 * S, 0.028 * S], [0, 0.030 * S]], 10);
        knobGeo.rotateX(Math.PI * 0.5);
        for (const [idx, kx] of knobOffsets.entries()) {
            const knob = makeMesh(`${namePrefix}_knob_${idx + 1}`, knobGeo, matBrass);
            knob.position.set(kx, 0, 0.022 * S);
            off.add(knob);
        }
        knobGeo.dispose();
        return { pivot, off };
    };

    const centerDrawer = buildDrawer('drawer_center', 0, L.centerDrawerW, L.drawerStroke, 1.0, true);
    const sideX = L.centerDrawerW * 0.5 + 0.028 * S + L.sideDrawerW * 0.5;
    buildDrawer('drawer_l', sideX, L.sideDrawerW, L.sideDrawerStroke, 0.55, false);
    buildDrawer('drawer_r', -sideX, L.sideDrawerW, L.sideDrawerStroke, 0.35, false);

    // Jewelry organizer divider inside center drawer
    const orgBar = makeMesh('drawer_center_divider', makeRoundedBox(0.010 * S, L.drawerH * 0.42, L.drawerD - 0.056 * S, 0.003 * S, 1, 2.4), matBody);
    orgBar.position.set(0, -L.drawerH * 0.14, -L.drawerD * 0.5);
    centerDrawer.off.add(orgBar);

    // Tabletop hutch riser with recessed trinket cubbies & rear cable/mount trim
    const hutchBase = markNamedPart(makeMesh('vanity_hutch_riser', bakeConvexEdgeHighlight(makeRoundedBox(L.hutchW, L.hutchH, L.hutchD, 0.014 * S, 2, L.smoothness)), matBody));
    hutchBase.position.set(0, L.deskH + L.hutchH * 0.5 - 0.006 * S, L.hutchZ);
    animGroup.add(hutchBase);

    const hutchCap = makeMesh('vanity_hutch_cap', makeRoundedBox(L.hutchW + 0.018 * S, 0.018 * S, L.hutchD + 0.016 * S, 0.007 * S, 2, 2.5), matTrim);
    hutchCap.position.set(0, L.mirrorBaseY - 0.004 * S, L.hutchZ);
    animGroup.add(hutchCap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cubby = makeMesh(`vanity_hutch_cubby_${tag}`, makeRecessedPanel(L.hutchW * 0.25, L.hutchH * 0.70, 0.032 * S, 0.012 * S, 0.022 * S, 0.004 * S, { upAxis: '+z' }), matTrim);
        cubby.position.set(sgn * L.hutchW * 0.33, L.deskH + L.hutchH * 0.48, L.hutchZ + L.hutchD * 0.5 - 0.006 * S);
        animGroup.add(cubby);
    }

    // Rear decorative panel on hutch back (-Z)
    const hutchRearPanel = makeMesh('vanity_hutch_rear_panel', makeRecessedPanel(L.hutchW * 0.78, L.hutchH * 0.72, 0.018 * S, 0.014 * S, 0.008 * S, 0.003 * S), matTrim);
    hutchRearPanel.rotation.y = Math.PI;
    hutchRearPanel.position.set(0, L.deskH + L.hutchH * 0.48, L.hutchZ - L.hutchD * 0.5 - 0.002 * S);
    animGroup.add(hutchRearPanel);

    // Helper for arched mirror 2D profile
    const makeArchPoints = (w, h, archH, segs = 12) => {
        const pts = [[-w * 0.5, 0], [w * 0.5, 0]];
        const rectH = h - archH;
        for (let i = 0; i <= segs; i++) {
            const ang = (i / segs) * Math.PI;
            pts.push([Math.cos(ang) * w * 0.5, rectH + Math.sin(ang) * archH]);
        }
        return pts;
    };

    const makeOvalPoints = (rx, ry, segs = 24) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(ang) * rx, Math.sin(ang) * ry]);
        }
        return pts;
    };

    const bulbGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
    const socketGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 8);

    if (hasSideWings) {
        // Tri-fold arched vanity mirror with twin hinged wing mirrors + sconce bulbs
        const archPts = makeArchPoints(L.centerMirrorW, L.centerMirrorH, L.centerMirrorW * 0.24, 14);
        const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.mirrorThick, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
        const centerFrame = markNamedPart(makeMesh('vanity_mirror_center_frame', frameGeo, matBody));
        centerFrame.position.set(0, L.mirrorBaseY + 0.018 * S, L.hutchZ - 0.012 * S);
        animGroup.add(centerFrame);

        const glassPts = makeArchPoints(L.centerMirrorW - 0.052 * S, L.centerMirrorH - 0.048 * S, (L.centerMirrorW - 0.052 * S) * 0.24, 14);
        const glassGeo = makeBeveledExtrude(glassPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const centerGlass = makeMesh('vanity_mirror_center_glass', glassGeo, matMirror);
        centerGlass.position.set(0, L.mirrorBaseY + 0.040 * S, L.hutchZ - 0.012 * S + L.mirrorThick * 0.5 + 0.002 * S);
        animGroup.add(centerGlass);

        // Rear brass decorative backing medallion for back 3/4 polish
        const backPlate = makeMesh('vanity_mirror_back_plate', makeRecessedPanel(L.centerMirrorW * 0.72, L.centerMirrorH * 0.66, 0.014 * S, 0.018 * S, 0.007 * S, 0.003 * S), matTrim);
        backPlate.rotation.y = Math.PI;
        backPlate.position.set(0, L.mirrorBaseY + L.centerMirrorH * 0.44, L.hutchZ - 0.012 * S - L.mirrorThick * 0.5 - 0.004 * S);
        animGroup.add(backPlate);

        // Twin brass mounting stanchions anchoring center mirror into hutch
        for (const sgn of [-1, 1]) {
            const sx = sgn * L.centerMirrorW * 0.34;
            makeStrutBetween(
                `vanity_mirror_post_${sgn > 0 ? 'l' : 'r'}`,
                [sx, L.mirrorBaseY - 0.014 * S, L.hutchZ - 0.012 * S],
                [sx, L.mirrorBaseY + 0.045 * S, L.hutchZ - 0.012 * S],
                0.013 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
            );
            // Brass sconce bulb mounted at top corner of center mirror
            const sconceX = sgn * (L.centerMirrorW * 0.42);
            const sconceY = L.mirrorBaseY + L.centerMirrorH * 0.80;
            const sconceZ = L.hutchZ - 0.012 * S + L.mirrorThick * 0.5 + 0.006 * S;
            const bSock = makeMesh(`vanity_sconce_base_${sgn > 0 ? 'l' : 'r'}`, socketGeo, matBrass);
            bSock.rotation.x = Math.PI * 0.5;
            bSock.position.set(sconceX, sconceY, sconceZ);
            const bGlow = makeMesh(`vanity_sconce_bulb_${sgn > 0 ? 'l' : 'r'}`, bulbGeo, matGlow, false);
            bGlow.position.set(sconceX, sconceY, sconceZ + 0.022 * S);
            animGroup.add(bSock, bGlow);
        }

        // Crown brass crest ornament at top of arch
        const crest = makeMesh('vanity_mirror_crest', makeRoundedBox(0.085 * S, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.3), matBrass);
        crest.position.set(0, L.mirrorBaseY + L.centerMirrorH + 0.022 * S, L.hutchZ - 0.012 * S);
        animGroup.add(crest);

        // Articulated left and right hinged wing mirrors
        const wingPts = makeArchPoints(L.wingMirrorW, L.wingMirrorH, L.wingMirrorW * 0.22, 10);
        const wingFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.mirrorThick * 0.85, 0.006 * S, { axis: 'z', bevelSegments: 2 }));
        const wingGlassPts = makeArchPoints(L.wingMirrorW - 0.038 * S, L.wingMirrorH - 0.038 * S, (L.wingMirrorW - 0.038 * S) * 0.22, 10);
        const wingGlassGeo = makeBeveledExtrude(wingGlassPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingeX = sgn * (L.centerMirrorW * 0.5 + 0.008 * S);
            const hingeY = L.mirrorBaseY + 0.036 * S;
            const hingeZ = L.hutchZ - 0.012 * S;
            const wingPivot = markNamedPart(mountPivotAtLocal(`mirror_wing_${tag}_pivot`, animGroup, [hingeX, hingeY, hingeZ], {
                role: 'mirror_wing_hinge', kind: 'rigid_pivot', axes: ['y'],
                limitsDeg: sgn > 0 ? { y: [-65, 10] } : { y: [-10, 65] },
                defaultOpenRatio: openAmount
            }));
            const wingAngle = -sgn * (0.28 + openAmount * 0.34);
            const wingOff = makeOffsetGroup(wingPivot, `mirror_wing_${tag}_offset`, { rot: [0, wingAngle, 0] });

            const wFrame = makeMesh(`vanity_wing_frame_${tag}`, wingFrameGeo, matBody);
            wFrame.position.set(sgn * (L.wingMirrorW * 0.5 + 0.006 * S), 0, 0);
            const wGlass = makeMesh(`vanity_wing_glass_${tag}`, wingGlassGeo, matMirror);
            wGlass.position.set(sgn * (L.wingMirrorW * 0.5 + 0.006 * S), 0.018 * S, L.mirrorThick * 0.42 + 0.002 * S);
            const wBack = makeMesh(`vanity_wing_back_${tag}`, makeRoundedBox(L.wingMirrorW * 0.70, L.wingMirrorH * 0.68, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
            wBack.position.set(sgn * (L.wingMirrorW * 0.5 + 0.006 * S), L.wingMirrorH * 0.44, -L.mirrorThick * 0.42 - 0.002 * S);
            wingOff.add(wFrame, wGlass, wBack);

            // Twin brass hinge barrels along the vertical seam
            for (const hyFrac of [0.22, 0.72]) {
                const hBarrel = makeMesh(`vanity_wing_hinge_${tag}_${hyFrac > 0.5 ? 'top' : 'bot'}`, makeRoundedBox(0.016 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.4), matBrass);
                hBarrel.position.set(hingeX, hingeY + L.wingMirrorH * hyFrac, hingeZ + 0.004 * S);
                animGroup.add(hBarrel);
            }
        }
        wingFrameGeo.dispose();
        wingGlassGeo.dispose();
    } else {
        // Hollywood oval tiltable mirror with marquee vanity bulbs
        const postX = L.centerMirrorW * 0.5 + 0.032 * S;
        const pivotY = L.mirrorBaseY + L.centerMirrorH * 0.52 + 0.03 * S;
        const pivotZ = L.hutchZ - 0.008 * S;

        const postGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.03 * S], [0.016 * S, L.centerMirrorH * 0.56],
            [0.022 * S, L.centerMirrorH * 0.60], [0, L.centerMirrorH * 0.62]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`vanity_mirror_post_${tag}`, postGeo, matBody);
            post.position.set(sgn * postX, L.mirrorBaseY - 0.010 * S, pivotZ);
            const pin = makeMesh(`vanity_mirror_trunnion_${tag}`, makeRoundedBox(0.048 * S, 0.024 * S, 0.024 * S, 0.007 * S, 1, 2.4), matBrass);
            pin.position.set(sgn * (postX - 0.016 * S), pivotY, pivotZ);
            animGroup.add(post, pin);
        }
        postGeo.dispose();

        const mirrorTiltPivot = markNamedPart(mountPivotAtLocal('mirror_tilt_pivot', animGroup, [0, pivotY, pivotZ], {
            role: 'mirror_tilt', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-20, 20] }, defaultOpenRatio: openAmount
        }));
        const mirrorTiltOff = makeOffsetGroup(mirrorTiltPivot, 'mirror_tilt_offset', { rot: [-0.06 - openAmount * 0.16, 0, 0] });

        const rx = L.centerMirrorW * 0.5;
        const ry = L.centerMirrorH * 0.5;
        const ovalFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOvalPoints(rx, ry, 24), L.mirrorThick, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
        const ovalFrame = makeMesh('vanity_oval_mirror_frame', ovalFrameGeo, matBody);
        const ovalBrassGeo = makeBeveledExtrude(makeOvalPoints(rx - 0.018 * S, ry - 0.018 * S, 24), L.mirrorThick + 0.006 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
        const ovalBrass = makeMesh('vanity_oval_mirror_bezel', ovalBrassGeo, matBrass);
        const ovalGlassGeo = makeBeveledExtrude(makeOvalPoints(rx - 0.036 * S, ry - 0.036 * S, 24), 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const ovalGlass = makeMesh('vanity_oval_mirror_glass', ovalGlassGeo, matMirror);
        ovalGlass.position.z = L.mirrorThick * 0.5 + 0.003 * S;

        const ovalBack = makeMesh('vanity_oval_mirror_back', makeRoundedBox(rx * 1.15, ry * 1.15, 0.012 * S, 0.006 * S, 1, 2.5), matTrim);
        ovalBack.position.z = -L.mirrorThick * 0.5 - 0.004 * S;
        mirrorTiltOff.add(ovalFrame, ovalBrass, ovalGlass, ovalBack);

        // 10 Hollywood marquee bulbs arrayed around the upper/side oval perimeter
        const bulbCount = 10;
        for (let i = 0; i < bulbCount; i++) {
            const ang = -Math.PI * 0.18 + (i / (bulbCount - 1)) * Math.PI * 1.36;
            const bx = Math.cos(ang) * (rx - 0.022 * S);
            const by = Math.sin(ang) * (ry - 0.022 * S);
            const bz = L.mirrorThick * 0.5 + 0.006 * S;
            const sock = makeMesh(`vanity_bulb_sock_${i + 1}`, socketGeo, matBrass);
            sock.rotation.x = Math.PI * 0.5;
            sock.position.set(bx, by, bz);
            const glow = makeMesh(`vanity_bulb_${i + 1}`, bulbGeo, matGlow, false);
            glow.position.set(bx, by, bz + 0.020 * S);
            mirrorTiltOff.add(sock, glow);
        }
    }
    bulbGeo.dispose();
    socketGeo.dispose();

    // Tabletop cosmetics & jewelry storytelling props
    // 1. Sculpted glass perfume bottle + inner liquid + brass atomizer (right side)
    const perfumeGroup = makeGroup('vanity_perfume_group');
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.034 * S, 0.018 * S], [0.034 * S, 0.062 * S],
        [0.014 * S, 0.076 * S], [0.014 * S, 0.090 * S], [0, 0.090 * S]
    ], 12);
    const liquidGeo = makeLatheProfile([
        [0, 0.008 * S], [0.026 * S, 0.008 * S], [0.028 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const perfumeLiquid = makeMesh('vanity_perfume_liquid', liquidGeo, matLiquid, false);
    const perfumeBottle = makeMesh('vanity_perfume_bottle', bottleGeo, matGlass, false);
    const perfumeCap = makeMesh('vanity_perfume_cap', makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.2), matBrass);
    perfumeCap.position.y = 0.100 * S;
    perfumeGroup.add(perfumeLiquid, perfumeBottle, perfumeCap);
    perfumeGroup.position.set(-L.deskW * 0.34, L.deskH - 0.002 * S, 0.06 * S);
    perfumeGroup.rotation.y = 0.24;
    animGroup.add(perfumeGroup);
    bottleGeo.dispose();
    liquidGeo.dispose();

    // 2. Open eyeshadow compact with 256px canvas decal pans (left side)
    const compactX = L.deskW * 0.32;
    const compactZ = 0.09 * S;
    const compactBase = makeMesh('vanity_compact_base', makeRoundedBox(0.115 * S, 0.014 * S, 0.082 * S, 0.005 * S, 1, 2.5), matBrass);
    compactBase.position.set(compactX, L.deskH + 0.005 * S, compactZ);
    compactBase.rotation.y = -0.22;
    animGroup.add(compactBase);
    mountSurfaceDecal('vanity_compact_pans', compactBase, paletteDecalMat, [0.102 * S, 0.070 * S], {
        face: '+y', surfaceOffset: 0.0025 * S, conformToSurface: 'auto'
    });

    const compactLid = makeMesh('vanity_compact_lid', makeRoundedBox(0.115 * S, 0.010 * S, 0.082 * S, 0.004 * S, 1, 2.5), matBrass);
    compactLid.position.set(compactX + 0.008 * S, L.deskH + 0.044 * S, compactZ - 0.046 * S);
    compactLid.rotation.set(-1.12, -0.22, 0);
    animGroup.add(compactLid);

    // 3. Brass brush holder cup + 3 angled cosmetic brushes (rear right)
    const cupX = -L.deskW * 0.24;
    const cupZ = -0.02 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.082 * S], [0.025 * S, 0.082 * S],
        [0.022 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const brushCup = makeMesh('vanity_brush_cup', cupGeo, matBrass);
    brushCup.position.set(cupX, L.deskH - 0.002 * S, cupZ);
    animGroup.add(brushCup);
    cupGeo.dispose();

    const brushOffsets = [[-0.010, 0.006, -0.022, 0.012], [0.008, -0.008, 0.020, -0.018], [0.002, 0.010, 0.006, 0.024]];
    const bristleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    bristleGeo.scale(1.0, 1.45, 1.0);
    for (const [idx, [bx0, bz0, bx1, bz1]] of brushOffsets.entries()) {
        const pA = [cupX + bx0 * S, L.deskH + 0.012 * S, cupZ + bz0 * S];
        const pB = [cupX + bx1 * S, L.deskH + (0.125 + idx * 0.014) * S, cupZ + bz1 * S];
        makeStrutBetween(`vanity_brush_handle_${idx + 1}`, pA, pB, 0.004 * S, matTrim, { parent: animGroup });
        const tip = makeMesh(`vanity_brush_tip_${idx + 1}`, bristleGeo, matVelvet);
        tip.position.set(pB[0], pB[1] + 0.008 * S, pB[2]);
        animGroup.add(tip);
    }
    bristleGeo.dispose();

    // 4. Shallow brass jewelry saucer (left front)
    const dishGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.056 * S, 0.014 * S], [0.052 * S, 0.016 * S],
        [0.034 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const dish = makeMesh('vanity_jewelry_dish', dishGeo, matBrass);
    dish.position.set(L.deskW * 0.16, L.deskH - 0.002 * S, 0.14 * S);
    animGroup.add(dish);
    dishGeo.dispose();

    // Standard sockets
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', centerDrawer.off, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.deskW * 0.34, L.deskH, 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.deskW * 0.34, L.deskH, 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Analytical physics colliders
    addCollider({
        name: 'col_vanity_table_base', type: 'box', parentNode: animGroup,
        center: [0, L.deskH * 0.5, 0],
        halfExtents: [L.deskW * 0.5, L.deskH * 0.5, L.deskD * 0.5],
        layer: 'prop'
    });
    const upperW = hasSideWings ? (L.centerMirrorW + L.wingMirrorW * 1.8) : (L.centerMirrorW + 0.10 * S);
    const upperH = L.hutchH + L.centerMirrorH + 0.06 * S;
    addCollider({
        name: 'col_vanity_mirror_hutch', type: 'box', parentNode: animGroup,
        center: [0, L.deskH + upperH * 0.5, L.hutchZ],
        halfExtents: [upperW * 0.5, upperH * 0.5, L.hutchD * 0.65],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}