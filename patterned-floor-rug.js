// Asset: patterned_floor_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Woven patterned floor rug with sculpted borders, braided tassels, brass corner weights, and optional floor pouf & lantern
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'patterned_floor_rug',
    name: 'Patterned Floor Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'cozy_interior'],
    sceneTags: ['rug', 'carpet', 'floor', 'interior', 'furniture', 'textile', 'woven', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'persian_crimson', options: ['persian_crimson', 'nordic_indigo', 'terracotta_kilim'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rugWidth: { type: 'number', group: 'proportion', default: 2.00, min: 1.50, max: 2.50, step: 0.10 },
        rugShape: { type: 'select', group: 'structure', default: 'rectangular', options: ['rectangular', 'runner', 'oval_medallion'] },
        hasFringeTassels: { type: 'boolean', group: 'structure', default: true },
        hasCornerPouf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Persian Medallion Rug',
            values: { colorway: 'persian_crimson', accentColor: '', rugWidth: 2.00, rugShape: 'rectangular', hasFringeTassels: true, hasCornerPouf: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Nordic Runner',
            values: { colorway: 'nordic_indigo', accentColor: '', rugWidth: 1.50, rugShape: 'runner', hasFringeTassels: false, hasCornerPouf: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Kilim Lounge Rug',
            values: { colorway: 'terracotta_kilim', accentColor: '', rugWidth: 2.50, rugShape: 'rectangular', hasFringeTassels: true, hasCornerPouf: true, nightMode: false }
        },
        night_or_state: {
            label: 'Evening Lantern Lounge',
            values: { colorway: 'persian_crimson', accentColor: '#FF9E2C', rugWidth: 2.10, rugShape: 'rectangular', hasFringeTassels: true, hasCornerPouf: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Oval Indigo Medallion',
            values: { colorway: 'nordic_indigo', accentColor: '#00E5FF', rugWidth: 2.00, rugShape: 'oval_medallion', hasFringeTassels: true, hasCornerPouf: false, nightMode: false }
        }
    },
    relatedAssets: ['cozy_reading_armchair', 'walnut_coffee_table', 'woven_floor_pouf', 'brass_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['persian_crimson', 'nordic_indigo', 'terracotta_kilim'], 'persian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rugWidth = clamp(options.rugWidth, 1.50, 2.50, 2.00);
    const rugShape = pick(options.rugShape, ['rectangular', 'runner', 'oval_medallion'], 'rectangular');
    const hasFringeTassels = options.hasFringeTassels !== undefined ? Boolean(options.hasFringeTassels) : true;
    const hasCornerPouf = options.hasCornerPouf !== undefined ? Boolean(options.hasCornerPouf) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rugWidth, rugShape, hasFringeTassels, hasCornerPouf, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        persian_crimson: {
            pile: '#8E2934', border: '#263859', trim: '#D4A24C', fringe: '#EFE5D1',
            underpad: '#3B3430', pouf: '#33524C', brass: '#D4A24C', glow: '#FF9E2C',
            decalBg: '#7E222D', decalPrimary: '#EFE5D1', decalAccent: '#D4A24C', decalMid: '#263859'
        },
        nordic_indigo: {
            pile: '#2D486E', border: '#E4DAC8', trim: '#4F779E', fringe: '#F4EFE4',
            underpad: '#343A42', pouf: '#9C6B3F', brass: '#C4CCD4', glow: '#FFD88A',
            decalBg: '#274063', decalPrimary: '#F2ECE1', decalAccent: '#7FA6C9', decalMid: '#1C2E4A'
        },
        terracotta_kilim: {
            pile: '#B6543A', border: '#3E5B4C', trim: '#E0B262', fringe: '#F0E4CE',
            underpad: '#40342C', pouf: '#6E4726', brass: '#D6A44B', glow: '#FF9E2C',
            decalBg: '#A64B33', decalPrimary: '#F5EAD6', decalAccent: '#E0B262', decalMid: '#2F483B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.persian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const depthRatio = rugShape === 'runner' ? 0.44 : (rugShape === 'oval_medallion' ? 0.76 : 0.72);
    const rugD = rugWidth * depthRatio;
    const L = strictLayout({
        rugW: rugWidth,
        rugD,
        padH: 0.008,
        pileH: 0.022,
        topY: 0.028,
        borderW: 0.082,
        borderH: 0.012,
        innerTrimW: 0.028,
        innerTrimH: 0.008,
        fringeLen: 0.11,
        rPouf: 0.21,
        poufH: 0.20,
        rTray: 0.14,
        trayH: 0.024,
        rLantern: 0.068,
        lanternH: 0.20,
        rStud: 0.014,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matUnderpad = makeMat('mat_rug_underpad', 'secondary_trim', {
        color: pal.underpad, roughness: 0.90, metalness: 0.0, microKind: 'rubber'
    });
    const matPile = makeMat('mat_rug_pile', 'primary_surface', {
        color: pal.pile, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBorder = makeMat('mat_rug_border', 'cloth_accent', {
        color: pal.border, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matTrim = makeMat('mat_rug_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'cloth'
    });
    const matFringe = makeMat('mat_rug_fringe', 'cloth_accent', {
        color: pal.fringe, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matPouf = makeMat('mat_rug_pouf', 'secondary_trim', {
        color: pal.pouf, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_rug_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_rug_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const isOval = rugShape === 'oval_medallion';
    const matPatternDecal = makeCanvasDecal('mat_rug_pattern_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);

        // Subtle woven weft/warp texture lines
        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        ctx.lineWidth = 1;
        for (let y = 4; y < h; y += 6) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(0,0,0,0.06)';
        for (let x = 4; x < w; x += 8) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }

        const cx = w * 0.5, cy = h * 0.5;
        if (isOval) {
            // Concentric medallion rings
            const rings = [
                { r: 0.46, col: pal.decalMid, lw: 22 },
                { r: 0.41, col: pal.decalAccent, lw: 6 },
                { r: 0.35, col: pal.decalPrimary, lw: 10 },
                { r: 0.26, col: pal.decalMid, lw: 16 }
            ];
            for (const rg of rings) {
                ctx.beginPath();
                ctx.arc(cx, cy, w * rg.r, 0, Math.PI * 2);
                ctx.strokeStyle = rg.col;
                ctx.lineWidth = rg.lw;
                ctx.stroke();
            }
            // Radial woven lotus petals
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2;
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(a);
                ctx.fillStyle = i % 2 === 0 ? pal.decalPrimary : pal.decalAccent;
                ctx.beginPath();
                ctx.moveTo(0, -w * 0.10);
                ctx.lineTo(w * 0.045, -w * 0.24);
                ctx.lineTo(0, -w * 0.34);
                ctx.lineTo(-w * 0.045, -w * 0.24);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }
            // Central octagram
            ctx.fillStyle = pal.decalAccent;
            ctx.beginPath();
            for (let i = 0; i < 16; i++) {
                const a = (i / 16) * Math.PI * 2;
                const rad = i % 2 === 0 ? w * 0.14 : w * 0.075;
                const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = pal.decalBg;
            ctx.beginPath(); ctx.arc(cx, cy, w * 0.045, 0, Math.PI * 2); ctx.fill();
        } else {
            // Double geometric rectangular border band
            ctx.strokeStyle = pal.decalMid;
            ctx.lineWidth = 26;
            ctx.strokeRect(22, 22, w - 44, h - 44);
            ctx.strokeStyle = pal.decalAccent;
            ctx.lineWidth = 6;
            ctx.strokeRect(42, 42, w - 84, h - 84);
            ctx.strokeStyle = pal.decalPrimary;
            ctx.lineWidth = 4;
            ctx.strokeRect(56, 56, w - 112, h - 112);

            // Repeating kilim diamonds along top & bottom bands
            ctx.fillStyle = pal.decalPrimary;
            const stepX = 36;
            for (let x = 60; x <= w - 60; x += stepX) {
                for (const y of [22, h - 22]) {
                    ctx.beginPath();
                    ctx.moveTo(x, y - 9); ctx.lineTo(x + 10, y);
                    ctx.lineTo(x, y + 9); ctx.lineTo(x - 10, y);
                    ctx.closePath(); ctx.fill();
                }
            }

            // Corner spandrel triangles
            const sp = 96;
            ctx.fillStyle = pal.decalMid;
            const corners = [[58, 58, 1, 1], [w - 58, 58, -1, 1], [58, h - 58, 1, -1], [w - 58, h - 58, -1, -1]];
            for (const [bx, by, dx, dy] of corners) {
                ctx.beginPath();
                ctx.moveTo(bx, by); ctx.lineTo(bx + dx * sp, by); ctx.lineTo(bx, by + dy * sp);
                ctx.closePath(); ctx.fill();
                ctx.fillStyle = pal.decalAccent;
                ctx.beginPath();
                ctx.moveTo(bx + dx * 12, by + dy * 12);
                ctx.lineTo(bx + dx * (sp * 0.56), by + dy * 12);
                ctx.lineTo(bx + dx * 12, by + dy * (sp * 0.56));
                ctx.closePath(); ctx.fill();
                ctx.fillStyle = pal.decalMid;
            }

            // Central diamond medallion
            const drawDiamond = (rx, ry, fill) => {
                ctx.fillStyle = fill;
                ctx.beginPath();
                ctx.moveTo(cx, cy - ry); ctx.lineTo(cx + rx, cy);
                ctx.lineTo(cx, cy + ry); ctx.lineTo(cx - rx, cy);
                ctx.closePath(); ctx.fill();
            };
            drawDiamond(w * 0.27, h * 0.27, pal.decalMid);
            drawDiamond(w * 0.22, h * 0.22, pal.decalAccent);
            drawDiamond(w * 0.16, h * 0.16, pal.decalPrimary);
            drawDiamond(w * 0.09, h * 0.09, pal.decalBg);
            drawDiamond(w * 0.04, h * 0.04, pal.decalAccent);
        }
    }, {
        width: 512, height: 512, roughness: 0.88, metalness: 0.0,
        transparent: isOval, clipCircle: isOval, alphaTest: isOval ? 0.35 : 0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.persian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rug_underpad) matByName.mat_rug_underpad.color.set(p.underpad);
        if (matByName.mat_rug_pile) matByName.mat_rug_pile.color.set(p.pile);
        if (matByName.mat_rug_border) matByName.mat_rug_border.color.set(p.border);
        if (matByName.mat_rug_trim) matByName.mat_rug_trim.color.set(p.trim);
        if (matByName.mat_rug_fringe) matByName.mat_rug_fringe.color.set(p.fringe);
        if (matByName.mat_rug_pouf) matByName.mat_rug_pouf.color.set(p.pouf);
        if (matByName.mat_rug_brass) matByName.mat_rug_brass.color.set(p.brass);
        if (matByName.mat_rug_glow) {
            matByName.mat_rug_glow.color.set(g);
            setDayEmissive(matByName.mat_rug_glow, g, 0.22);
            setNightEmissive(matByName.mat_rug_glow, g, 1.55);
        }
    });

    const rugBaseGroup = makeGroup('rug_base_group');
    animGroup.add(rugBaseGroup);

    const makeOvalPts = (rx, rz, segs = 28) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
        }
        return pts;
    };

    const studGeo = makeLatheProfile([
        [0, 0], [L.rStud, 0], [L.rStud * 0.92, 0.006], [L.rStud * 0.48, 0.011], [0, 0.012]
    ], 10);

    let pileMesh = null;

    if (isOval) {
        const padGeo = makeBeveledExtrude(makeOvalPts(L.rugW * 0.5 - 0.028, L.rugD * 0.5 - 0.028, 28), L.padH, 0.002, { axis: 'y', bevelSegments: 1 });
        const padMesh = markNamedPart(makeMesh('rug_underpad', padGeo, matUnderpad));
        padMesh.position.set(0, L.padH * 0.5, 0);
        rugBaseGroup.add(padMesh);

        const pileGeo = makeBeveledExtrude(makeOvalPts(L.rugW * 0.5, L.rugD * 0.5, 32), L.pileH, 0.007, { axis: 'y', bevelSegments: 2 });
        pileMesh = markNamedPart(makeMesh('rug_pile_body', pileGeo, matPile));
        pileMesh.position.set(0, 0.006 + L.pileH * 0.5, 0);
        rugBaseGroup.add(pileMesh);

        // Closed braided outer border piping & inner accent piping
        const outerPts = [], innerPts = [];
        for (let i = 0; i < 32; i++) {
            const a = (i / 32) * Math.PI * 2;
            outerPts.push([Math.cos(a) * (L.rugW * 0.5 - 0.036), L.topY + 0.004, Math.sin(a) * (L.rugD * 0.5 - 0.036)]);
            innerPts.push([Math.cos(a) * (L.rugW * 0.5 - 0.118), L.topY + 0.002, Math.sin(a) * (L.rugD * 0.5 - 0.118)]);
        }
        const outerRing = markNamedPart(makeMesh('rug_oval_border_outer', makeTaperedTube(outerPts, 0.018, 32, 8, { closed: true, profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] }), matBorder));
        const innerRing = markNamedPart(makeMesh('rug_oval_border_inner', makeTaperedTube(innerPts, 0.011, 32, 8, { closed: true, profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] }), matTrim));
        rugBaseGroup.add(outerRing, innerRing);

        // 4 cardinal woven clasps + 4 diagonal spandrel pads + 4 brass corner weight studs + 4 edge motifs
        const cardAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
        for (const [idx, ang] of cardAngles.entries()) {
            const cx = Math.cos(ang) * (L.rugW * 0.5 - 0.078);
            const cz = Math.sin(ang) * (L.rugD * 0.5 - 0.078);
            const clasp = markNamedPart(makeMesh(`rug_cardinal_motif_${idx + 1}`, makeRoundedBox(0.085, 0.010, 0.052, 0.004, 1, L.smooth), matBorder));
            clasp.position.set(cx, L.topY + 0.002, cz);
            clasp.rotation.y = -ang;
            const knot = makeMesh(`rug_cardinal_knot_${idx + 1}`, makeRoundedBox(0.044, 0.011, 0.032, 0.004, 1, L.smooth), matTrim);
            knot.position.set(cx, L.topY + 0.004, cz);
            knot.rotation.y = -ang;
            rugBaseGroup.add(clasp, knot);
        }
        const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (const [idx, ang] of diagAngles.entries()) {
            const sx = Math.cos(ang) * (L.rugW * 0.5 - 0.078);
            const sz = Math.sin(ang) * (L.rugD * 0.5 - 0.078);
            const pad = markNamedPart(makeMesh(`rug_corner_pad_${idx + 1}`, makeRoundedBox(0.068, 0.009, 0.068, 0.005, 1, L.smooth), matBorder));
            pad.position.set(sx, L.topY + 0.002, sz);
            pad.rotation.y = Math.PI * 0.25;
            const stud = markNamedPart(makeMesh(`rug_corner_stud_${idx + 1}`, studGeo, matBrass));
            stud.position.set(sx, L.topY + 0.004, sz);
            rugBaseGroup.add(pad, stud);
        }

        // Central circular medallion decal sized cleanly inside inner oval ring
        const decalDiam = Math.min(L.rugW, L.rugD) * 0.62;
        mountSurfaceDecal('rug_pattern_decal', pileMesh, matPatternDecal, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: rugBaseGroup
        });
    } else {
        // Rectangular or Runner silhouette
        const padMesh = markNamedPart(makeMesh('rug_underpad', makeRoundedBox(L.rugW - 0.045, L.padH, L.rugD - 0.045, 0.012, 2, L.smooth), matUnderpad));
        padMesh.position.set(0, L.padH * 0.5, 0);
        rugBaseGroup.add(padMesh);

        pileMesh = markNamedPart(makeMesh('rug_pile_body', makeRoundedBox(L.rugW, L.pileH, L.rugD, 0.018, 2, L.smooth), matPile));
        pileMesh.position.set(0, 0.006 + L.pileH * 0.5, 0);
        rugBaseGroup.add(pileMesh);

        // Sculpted outer border rails (non-overlapping corners to prevent Z-fighting)
        const bW = L.borderW, bH = L.borderH;
        const innerSpanX = L.rugW - bW * 2 - 0.024;
        const innerSpanZ = L.rugD - bW * 2 - 0.024;
        const bFront = markNamedPart(makeMesh('rug_border_front', makeRoundedBox(L.rugW - 0.024, bH, bW, 0.006, 2, L.smooth), matBorder));
        bFront.position.set(0, L.topY + 0.002, L.rugD * 0.5 - bW * 0.5 - 0.012);
        const bBack = markNamedPart(makeMesh('rug_border_back', makeRoundedBox(L.rugW - 0.024, bH, bW, 0.006, 2, L.smooth), matBorder));
        bBack.position.set(0, L.topY + 0.002, -L.rugD * 0.5 + bW * 0.5 + 0.012);
        const bLeft = markNamedPart(makeMesh('rug_border_left', makeRoundedBox(bW, bH, innerSpanZ, 0.006, 2, L.smooth), matBorder));
        bLeft.position.set(-L.rugW * 0.5 + bW * 0.5 + 0.012, L.topY + 0.002, 0);
        const bRight = markNamedPart(makeMesh('rug_border_right', makeRoundedBox(bW, bH, innerSpanZ, 0.006, 2, L.smooth), matBorder));
        bRight.position.set(L.rugW * 0.5 - bW * 0.5 - 0.012, L.topY + 0.002, 0);
        rugBaseGroup.add(bFront, bBack, bLeft, bRight);

        // Stepped inner gold/accent trim rails (inset cleanly inside outer border, distinct height)
        const tW = L.innerTrimW, tH = L.innerTrimH;
        const tOffX = L.rugW * 0.5 - bW - tW * 0.5 - 0.024;
        const tOffZ = L.rugD * 0.5 - bW - tW * 0.5 - 0.024;
        const tFront = makeMesh('rug_inner_trim_f', makeRoundedBox(tOffX * 2 + tW, tH, tW, 0.004, 1, L.smooth), matTrim);
        tFront.position.set(0, L.topY + 0.001, tOffZ);
        const tBack = makeMesh('rug_inner_trim_b', makeRoundedBox(tOffX * 2 + tW, tH, tW, 0.004, 1, L.smooth), matTrim);
        tBack.position.set(0, L.topY + 0.001, -tOffZ);
        const tLeft = makeMesh('rug_inner_trim_l', makeRoundedBox(tW, tH, Math.max(0.08, tOffZ * 2 - tW - 0.008), 0.004, 1, L.smooth), matTrim);
        tLeft.position.set(-tOffX, L.topY + 0.001, 0);
        const tRight = makeMesh('rug_inner_trim_r', makeRoundedBox(tW, tH, Math.max(0.08, tOffZ * 2 - tW - 0.008), 0.004, 1, L.smooth), matTrim);
        tRight.position.set(tOffX, L.topY + 0.001, 0);
        rugBaseGroup.add(tFront, tBack, tLeft, tRight);

        // Woven end-binding hems along -X and +X ends
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const hem = markNamedPart(makeMesh(`rug_end_binding_${tag}`, makeRoundedBox(0.024, 0.015, L.rugD - 0.020, 0.006, 1, L.smooth), matFringe));
            hem.position.set(sgn * (L.rugW * 0.5 - 0.004), L.topY - 0.006, 0);
            rugBaseGroup.add(hem);
        }

        // 4 corner woven spandrel pads + 4 hammered brass weight studs (ensures PBR spread in all presets)
        const cPosX = L.rugW * 0.5 - bW * 0.5 - 0.012;
        const cPosZ = L.rugD * 0.5 - bW * 0.5 - 0.012;
        let cIdx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cPad = markNamedPart(makeMesh(`rug_corner_pad_${cIdx}`, makeRoundedBox(bW * 0.72, 0.009, bW * 0.72, 0.005, 1, L.smooth), matTrim));
                cPad.position.set(sx * cPosX, L.topY + 0.007, sz * cPosZ);
                const cStud = markNamedPart(makeMesh(`rug_corner_stud_${cIdx}`, studGeo, matBrass));
                cStud.position.set(sx * cPosX, L.topY + 0.009, sz * cPosZ);
                rugBaseGroup.add(cPad, cStud);
                cIdx++;
            }
        }

        // 4 mid-edge diamond woven relief motifs on the outer border
        const edgeCoords = [
            [0, L.rugD * 0.5 - bW * 0.5 - 0.012],
            [0, -L.rugD * 0.5 + bW * 0.5 + 0.012],
            [-L.rugW * 0.5 + bW * 0.5 + 0.012, 0],
            [L.rugW * 0.5 - bW * 0.5 - 0.012, 0]
        ];
        for (const [idx, [ex, ez]] of edgeCoords.entries()) {
            const motif = makeMesh(`rug_edge_motif_${idx + 1}`, makeRoundedBox(0.044, 0.008, 0.044, 0.004, 1, L.smooth), matTrim);
            motif.position.set(ex, L.topY + 0.007, ez);
            motif.rotation.y = Math.PI * 0.25;
            rugBaseGroup.add(motif);
        }

        // Central patterned woven field decal — sized cleanly inside inner trim and clear of corner pouf/tray
        const decalW = Math.max(0.42, (tOffX * 2 - tW) * (hasCornerPouf ? 0.54 : 0.86));
        const decalD = Math.max(0.26, (tOffZ * 2 - tW) * (hasCornerPouf ? 0.58 : 0.86));
        mountSurfaceDecal('rug_pattern_decal', pileMesh, matPatternDecal, [decalW, decalD], {
            face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: rugBaseGroup
        });
    }
    studGeo.dispose();

    // Optional braided yarn fringe tassels along both ends
    if (hasFringeTassels) {
        if (isOval) {
            const tasselCount = 12;
            for (let i = 0; i < tasselCount; i++) {
                const ang = (i / tasselCount) * Math.PI * 2;
                const nx = Math.cos(ang), nz = Math.sin(ang);
                const startX = nx * (L.rugW * 0.5 - 0.014);
                const startZ = nz * (L.rugD * 0.5 - 0.014);
                const jitter = (rand() - 0.5) * 0.016;
                const endX = startX + nx * L.fringeLen - nz * jitter;
                const endZ = startZ + nz * L.fringeLen + nx * jitter;
                const pts = [
                    [startX, 0.016, startZ],
                    [(startX + endX) * 0.5, 0.012, (startZ + endZ) * 0.5],
                    [endX, 0.008, endZ]
                ];
                const tassel = makeMesh(`rug_fringe_oval_${i + 1}`, makeTaperedTube(pts, [0.008, 0.007, 0.005], 6, 6, { capEnds: true }), matFringe);
                rugBaseGroup.add(tassel);
            }
        } else {
            const countPerEnd = rugShape === 'runner' ? 6 : 9;
            const zSpan = L.rugD - 0.14;
            for (const sgn of [-1, 1]) {
                const tag = sgn < 0 ? 'l' : 'r';
                for (let i = 0; i < countPerEnd; i++) {
                    const u = countPerEnd > 1 ? (i / (countPerEnd - 1)) - 0.5 : 0;
                    const z0 = u * zSpan;
                    const jitterZ = (rand() - 0.5) * 0.018;
                    const xStart = sgn * (L.rugW * 0.5 - 0.012);
                    const xMid = sgn * (L.rugW * 0.5 + L.fringeLen * 0.52);
                    const xEnd = sgn * (L.rugW * 0.5 + L.fringeLen);
                    const pts = [
                        [xStart, 0.015, z0],
                        [xMid, 0.011, z0 + jitterZ * 0.5],
                        [xEnd, 0.007, z0 + jitterZ]
                    ];
                    const tassel = makeMesh(`rug_fringe_${tag}_${i + 1}`, makeTaperedTube(pts, [0.0085, 0.007, 0.005], 6, 6, { capEnds: true }), matFringe);
                    rugBaseGroup.add(tassel);
                }
            }
        }
    }

    // Optional asymmetric cozy corner floor pouf & hammered brass lantern tray (positioned cleanly outside central decal)
    let poufGroup = null;
    let lanternGroup = null;
    if (hasCornerPouf && rugShape !== 'runner') {
        const px = -L.rugW * 0.34;
        const pz = -L.rugD * 0.31;
        poufGroup = makeGroup('rug_pouf_group');
        poufGroup.position.set(px, L.topY - 0.003, pz);
        animGroup.add(poufGroup);

        const poufProfile = [
            [0, 0], [L.rPouf * 0.86, 0], [L.rPouf, L.poufH * 0.34],
            [L.rPouf * 1.02, L.poufH * 0.62], [L.rPouf * 0.88, L.poufH * 0.92],
            [L.rPouf * 0.45, L.poufH], [0, L.poufH * 0.95]
        ];
        const poufBody = markNamedPart(makeMesh('rug_pouf_cushion', makeLatheProfile(poufProfile, 18), matPouf));
        poufGroup.add(poufBody);

        const pipePtsTop = [], pipePtsBot = [];
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            pipePtsTop.push([Math.cos(a) * L.rPouf * 0.87, L.poufH * 0.90, Math.sin(a) * L.rPouf * 0.87]);
            pipePtsBot.push([Math.cos(a) * L.rPouf * 0.87, 0.012, Math.sin(a) * L.rPouf * 0.87]);
        }
        poufGroup.add(
            makeMesh('rug_pouf_piping_top', makeTaperedTube(pipePtsTop, 0.011, 18, 6, { closed: true }), matTrim),
            makeMesh('rug_pouf_piping_bot', makeTaperedTube(pipePtsBot, 0.010, 18, 6, { closed: true }), matTrim)
        );
        const btnGeo = makeLatheProfile([[0, 0], [0.024, 0.002], [0.022, 0.012], [0, 0.015]], 10);
        const poufBtn = makeMesh('rug_pouf_button_top', btnGeo, matBrass);
        poufBtn.position.set(0, L.poufH * 0.94, 0);
        poufGroup.add(poufBtn);
        btnGeo.dispose();

        // Hammered brass tray + miniature floor lantern on opposite rear corner for warm nightMode focal accent
        const lx = L.rugW * 0.34;
        const lz = -L.rugD * 0.30;
        lanternGroup = makeGroup('rug_lantern_group');
        lanternGroup.position.set(lx, L.topY - 0.002, lz);
        animGroup.add(lanternGroup);

        const trayGeo = makeLatheProfile([
            [0, 0], [L.rTray * 0.86, 0], [L.rTray, L.trayH],
            [L.rTray * 0.93, L.trayH], [L.rTray * 0.82, 0.008], [0, 0.008]
        ], 16);
        const trayMesh = markNamedPart(makeMesh('rug_brass_tray', trayGeo, matBrass));
        lanternGroup.add(trayMesh);
        trayGeo.dispose();

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern, 0], [L.rLantern * 0.92, 0.026], [0, 0.026]
        ], 12);
        const lanBase = markNamedPart(makeMesh('rug_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(0, 0.006, 0);
        lanternGroup.add(lanBase);
        lanBaseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [L.rLantern * 0.72, 0], [L.rLantern * 0.78, L.lanternH * 0.56],
            [L.rLantern * 0.68, L.lanternH * 0.58]
        ], 12);
        const lanGlass = makeMesh('rug_lantern_glass', glassGeo, matGlass, false);
        lanGlass.position.set(0, 0.028, 0);
        lanternGroup.add(lanGlass);
        glassGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.02, 0], [L.rLantern * 0.54, 0.044],
            [L.rLantern * 0.24, 0.062], [0, 0.068]
        ], 12);
        const lanCap = markNamedPart(makeMesh('rug_lantern_cap', bakeConvexEdgeHighlight(capGeo), matBrass));
        lanCap.position.set(0, 0.028 + L.lanternH * 0.56, 0);
        lanternGroup.add(lanCap);
        capGeo.dispose();

        // 3 vertical brass lantern cage struts
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.35;
            const rx = Math.cos(a) * L.rLantern * 0.86;
            const rz = Math.sin(a) * L.rLantern * 0.86;
            makeStrutBetween(
                `rug_lantern_post_${i + 1}`,
                [rx, 0.022, rz], [rx, 0.036 + L.lanternH * 0.56, rz],
                0.006, matBrass, { parent: lanternGroup, embed: 0.006 }
            );
        }

        // Top carry ring + glowing inner candle core
        const ringPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([Math.cos(a) * 0.022, 0.028 + L.lanternH * 0.56 + 0.082 + Math.sin(a) * 0.022, 0]);
        }
        lanternGroup.add(makeMesh('rug_lantern_ring', makeTaperedTube(ringPts, 0.0045, 12, 6, { closed: true }), matBrass));

        const flameGeo = makeLatheProfile([
            [0, 0], [0.022, 0.012], [0.018, 0.042], [0.008, 0.066], [0, 0.076]
        ], 10);
        const lanFlame = markNamedPart(makeMesh('rug_lantern_flame', flameGeo, matGlow, false));
        lanFlame.position.set(0, 0.032, 0);
        lanternGroup.add(lanFlame);
        flameGeo.dispose();
    }

    // Standard sockets & analytical colliders
    addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, 0, L.rugD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(rugBaseGroup, { name: 'col_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (poufGroup) {
        addAutoCollider(poufGroup, { name: 'col_rug_pouf', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    }
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_rug_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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