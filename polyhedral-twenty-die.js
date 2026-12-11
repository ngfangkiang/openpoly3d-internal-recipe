// Asset: polyhedral_twenty_die | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop artisan D20 icosahedron with 20 beveled numeral face plates, vertex filigree & hexagonal velvet rolling cradle.

export const meta = {
    id: 'polyhedral_twenty_die',
    name: 'Polyhedral Twenty Die',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.26,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'tabletop_die', 'polyhedral_d20'],
    sceneTags: ['d20', 'dice', 'polyhedral', 'tabletop', 'boardgame', 'rpg', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'arcane_cobalt',
            options: ['arcane_cobalt', 'crimson_obsidian', 'emerald_jade', 'ivory_brass']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        dieRadius: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.21, step: 0.01 },
        hasDisplayCradle: { type: 'boolean', group: 'structure', default: true },
        hasCornerFiligree: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Cobalt D20',
            values: {
                colorway: 'arcane_cobalt', accentColor: '', dieRadius: 0.16,
                hasDisplayCradle: true, hasCornerFiligree: true, nightMode: false, scale: 1.0
            }
        },
        compact_min: {
            label: 'Bare Pocket Ivory D20',
            values: {
                colorway: 'ivory_brass', accentColor: '', dieRadius: 0.13,
                hasDisplayCradle: false, hasCornerFiligree: false, nightMode: false, scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Crimson Relic D20',
            values: {
                colorway: 'crimson_obsidian', accentColor: '', dieRadius: 0.20,
                hasDisplayCradle: true, hasCornerFiligree: true, nightMode: false, scale: 1.20
            }
        },
        night_or_state: {
            label: 'Luminous Crit Night D20',
            values: {
                colorway: 'arcane_cobalt', accentColor: '#00E5FF', dieRadius: 0.17,
                hasDisplayCradle: true, hasCornerFiligree: true, nightMode: true, scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Freestanding Jade Filigree D20',
            values: {
                colorway: 'emerald_jade', accentColor: '#FF9E2C', dieRadius: 0.16,
                hasDisplayCradle: false, hasCornerFiligree: true, nightMode: false, scale: 1.0
            }
        }
    },
    relatedAssets: ['wooden_dice_tray', 'polyhedral_twelve_die', 'tabletop_gm_screen', 'miniature_hero_token'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeFaceted, makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(
        options.colorway,
        ['arcane_cobalt', 'crimson_obsidian', 'emerald_jade', 'ivory_brass'],
        'arcane_cobalt'
    );
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dieRadius = clamp(options.dieRadius, 0.12, 0.21, 0.16);
    const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
    const hasCornerFiligree = options.hasCornerFiligree !== undefined ? Boolean(options.hasCornerFiligree) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        colorway, accentColor, dieRadius, hasDisplayCradle, hasCornerFiligree, nightMode, scale: S
    });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: hasCornerFiligree ? 'epic' : 'rare'
    });

    const PALETTES = {
        arcane_cobalt: {
            body: '#244A9E',
            metal: '#D4A24C',
            numeral: '#FFF2C2',
            glow: '#00E5FF',
            wood: '#6E4726',
            velvet: '#2A1D3D'
        },
        crimson_obsidian: {
            body: '#2C2834',
            metal: '#D9A54A',
            numeral: '#FFE8B0',
            glow: '#FF3B6B',
            wood: '#4E311E',
            velvet: '#7A1C2A'
        },
        emerald_jade: {
            body: '#236B4E',
            metal: '#C9A85C',
            numeral: '#FFF5D6',
            glow: '#4DF2A6',
            wood: '#7A5230',
            velvet: '#1E3A34'
        },
        ivory_brass: {
            body: '#E8DEC8',
            metal: '#B8893A',
            numeral: '#3A281A',
            glow: '#FF9E2C',
            wood: '#8C5E36',
            velvet: '#334E68'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDie = dieRadius * S;
    const inradiusRatio = Math.sqrt((5 + 2 * Math.sqrt(5)) / 15);
    const edgeRatio = 4 / Math.sqrt(10 + 2 * Math.sqrt(5));
    const rIn = rDie * inradiusRatio;
    const edgeLen = rDie * edgeRatio;
    const plateDepth = 0.014 * S;
    const plateBevel = 0.004 * S;
    const cradleH = 0.044 * S;
    const cradleBedY = 0.024 * S;
    const rCradle = rDie * 1.48;
    const dieCenterY = (hasDisplayCradle ? cradleBedY : 0) + rIn + plateDepth * 0.5 + plateBevel;

    const L = strictLayout({
        S,
        rDie,
        rIn,
        edgeLen,
        plateDepth,
        plateBevel,
        cradleH,
        cradleBedY,
        rCradle,
        dieCenterY,
        rVertexCap: 0.017 * S,
        rStud: 0.008 * S
    });

    const matBody = makeMat('mat_d20_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.44,
        metalness: 0.08,
        hdrClearcoat: 0.65,
        hdrClearcoatRoughness: 0.14,
        weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_d20_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matMetal = makeMat('mat_d20_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matVelvet = makeMat('mat_cradle_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const matNumerals = makeCanvasDecal('mat_d20_numerals', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cols = 4;
        const rows = 5;
        const cw = w / cols;
        const ch = h / rows;

        for (let idx = 0; idx < 20; idx++) {
            const num = idx + 1;
            const col = idx % cols;
            const row = Math.floor(idx / cols);
            const cx = (col + 0.5) * cw;
            const cy = (row + 0.54) * ch;

            ctx.save();
            if (num === 20) {
                ctx.strokeStyle = pal.numeral;
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.arc(cx, cy - 3, cw * 0.34, 0, Math.PI * 2);
                ctx.stroke();
            }

            ctx.fillStyle = pal.numeral;
            ctx.font = num >= 10 ? 'bold 46px Georgia, serif' : 'bold 52px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(num), cx, cy, cw * 0.72);

            if (num === 6 || num === 9) {
                ctx.fillRect(cx - cw * 0.14, cy + ch * 0.24, cw * 0.28, 4.5);
            }
            ctx.restore();
        }
    }, {
        width: 512,
        height: 512,
        roughness: 0.22,
        metalness: 0.42,
        alphaTest: 0.45,
        transparent: false,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_cradle_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.numeral;
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('D20 · CRIT', w * 0.5, h * 0.52, w * 0.80);
    }, {
        width: 256,
        height: 128,
        roughness: 0.30,
        metalness: 0.50,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_d20_body) matByName.mat_d20_body.color.set(p.body);
        if (matByName.mat_d20_metal) matByName.mat_d20_metal.color.set(p.metal);
        if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
        if (matByName.mat_cradle_velvet) matByName.mat_cradle_velvet.color.set(p.velvet);
        if (matByName.mat_d20_core) {
            matByName.mat_d20_core.color.set(g);
            setDayEmissive(matByName.mat_d20_core, g, 0.28);
            setNightEmissive(matByName.mat_d20_core, g, 1.35);
        }
        if (matByName.mat_d20_numerals) {
            setDayEmissive(matByName.mat_d20_numerals, g, 0.12);
            setNightEmissive(matByName.mat_d20_numerals, g, 1.15);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.dieCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    // Build exact regular icosahedron oriented so Face 0 normal points +Y (Natural 20 on top, 1 flat on bottom)
    const rawIco = new THREE.IcosahedronGeometry(L.rDie, 0);
    const posAttr = rawIco.getAttribute('position');
    const firstV0 = new THREE.Vector3().fromBufferAttribute(posAttr, 0);
    const firstV1 = new THREE.Vector3().fromBufferAttribute(posAttr, 1);
    const firstV2 = new THREE.Vector3().fromBufferAttribute(posAttr, 2);
    const firstNorm = new THREE.Vector3().add(firstV0).add(firstV1).add(firstV2).normalize();
    const alignQuat = new THREE.Quaternion().setFromUnitVectors(firstNorm, new THREE.Vector3(0, 1, 0));
    rawIco.applyQuaternion(alignQuat);

    // Extract 20 faces and 12 unique vertices
    const faces = [];
    const uniqueVerts = [];
    const addUniqueVert = (v) => {
        for (const u of uniqueVerts) {
            if (u.distanceToSquared(v) < 1e-6) return;
        }
        uniqueVerts.push(v.clone());
    };

    const faceCount = Math.floor(posAttr.count / 3);
    for (let f = 0; f < faceCount; f++) {
        const a = new THREE.Vector3().fromBufferAttribute(posAttr, f * 3);
        const b = new THREE.Vector3().fromBufferAttribute(posAttr, f * 3 + 1);
        const c = new THREE.Vector3().fromBufferAttribute(posAttr, f * 3 + 2);
        addUniqueVert(a);
        addUniqueVert(b);
        addUniqueVert(c);
        const center = new THREE.Vector3().add(a).add(b).add(c).multiplyScalar(1 / 3);
        const normal = center.clone().normalize();
        faces.push({ a, b, c, center, normal });
    }
    rawIco.dispose();

    // Sort faces by elevation so index 0 is +Y (20), index 19 is -Y (1), and opposing pairs balance around 21
    faces.sort((u, v) => v.normal.y - u.normal.y || Math.atan2(u.normal.x, u.normal.z) - Math.atan2(v.normal.x, v.normal.z));
    const faceNumbers = [20, 2, 8, 14, 18, 4, 12, 16, 6, 10, 11, 15, 5, 9, 17, 3, 7, 13, 19, 1];

    // Inner faceted arcane core (visible in beveled grooves between the 20 face plates)
    const innerIco = new THREE.IcosahedronGeometry(L.rDie * 0.96, 0);
    innerIco.applyQuaternion(alignQuat);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(innerIco), 0.18, 0.22);
    const coreMesh = makeMesh('d20_inner_core', coreGeo, matCore);
    corePivot.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    // Build 20 beveled triangular face plates + 1 unified numeral inlay geometry
    const numPositions = [];
    const numNormals = [];
    const numUvs = [];
    const basisMat = new THREE.Matrix4();
    const faceQuat = new THREE.Quaternion();

    for (let f = 0; f < faces.length; f++) {
        const { a, b, c, center, normal } = faces[f];
        const num = faceNumbers[f];

        const refUp = Math.abs(normal.y) > 0.95
            ? new THREE.Vector3(0, 0, -1)
            : new THREE.Vector3(0, 1, 0);
        const ex = new THREE.Vector3().crossVectors(refUp, normal).normalize();
        const ey = new THREE.Vector3().crossVectors(normal, ex).normalize();

        const project2D = (pt, inset) => {
            const rel = pt.clone().sub(center).multiplyScalar(inset);
            return [rel.dot(ex), rel.dot(ey)];
        };

        const tri2D = [project2D(a, 0.87), project2D(b, 0.87), project2D(c, 0.87)];
        const cross2D = (tri2D[1][0] - tri2D[0][0]) * (tri2D[2][1] - tri2D[0][1])
            - (tri2D[1][1] - tri2D[0][1]) * (tri2D[2][0] - tri2D[0][0]);
        if (cross2D < 0) {
            const tmp = tri2D[1];
            tri2D[1] = tri2D[2];
            tri2D[2] = tmp;
        }

        const plateGeo = makeBeveledExtrude(tri2D, L.plateDepth, L.plateBevel, {
            axis: 'z',
            cornerRadius: L.edgeLen * 0.065,
            cornerSegments: 2,
            bevelSegments: 2,
            smoothBevel: true,
            bevelHighlight: 0.22
        });
        plateGeo.computeBoundingBox();
        const plateTopZ = plateGeo.boundingBox ? plateGeo.boundingBox.max.z : (L.plateDepth * 0.5 + L.plateBevel);

        const plateMesh = makeMesh(`d20_face_${String(num).padStart(2, '0')}`, plateGeo, matBody);
        basisMat.makeBasis(ex, ey, normal);
        faceQuat.setFromRotationMatrix(basisMat);
        plateMesh.quaternion.copy(faceQuat);
        plateMesh.position.copy(center);
        corePivot.add(num === 20 ? markNamedPart(plateMesh) : plateMesh);
        plateGeo.dispose();

        // Append outward-facing numeral quad (2 triangles) onto face top surface
        const tileIdx = num - 1;
        const col = tileIdx % 4;
        const row = Math.floor(tileIdx / 4);
        const u0 = col / 4 + 0.015;
        const u1 = (col + 1) / 4 - 0.015;
        const vTop = 1 - row / 5 - 0.015;
        const vBot = 1 - (row + 1) / 5 + 0.015;

        const halfQ = L.edgeLen * 0.22;
        const lift = plateTopZ + 0.0028 * S;
        const qCenter = center.clone().addScaledVector(normal, lift);
        const qBL = qCenter.clone().addScaledVector(ex, -halfQ).addScaledVector(ey, -halfQ);
        const qBR = qCenter.clone().addScaledVector(ex, halfQ).addScaledVector(ey, -halfQ);
        const qTR = qCenter.clone().addScaledVector(ex, halfQ).addScaledVector(ey, halfQ);
        const qTL = qCenter.clone().addScaledVector(ex, -halfQ).addScaledVector(ey, halfQ);

        for (const [p, uv] of [
            [qBL, [u0, vBot]], [qBR, [u1, vBot]], [qTR, [u1, vTop]],
            [qBL, [u0, vBot]], [qTR, [u1, vTop]], [qTL, [u0, vTop]]
        ]) {
            numPositions.push(p.x, p.y, p.z);
            numNormals.push(normal.x, normal.y, normal.z);
            numUvs.push(uv[0], uv[1]);
        }
    }

    const numGeo = new THREE.BufferGeometry();
    numGeo.setAttribute('position', new THREE.Float32BufferAttribute(numPositions, 3));
    numGeo.setAttribute('normal', new THREE.Float32BufferAttribute(numNormals, 3));
    numGeo.setAttribute('uv', new THREE.Float32BufferAttribute(numUvs, 2));
    const numMesh = makeMesh('d20_numeral_inlays', numGeo, matNumerals, false);
    corePivot.add(markNamedPart(numMesh));
    numGeo.dispose();

    // Optional vertex filigree caps on all 12 icosahedron vertices
    if (hasCornerFiligree) {
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [L.rVertexCap * 0.92, -0.008 * S],
            [L.rVertexCap, 0.002 * S],
            [L.rVertexCap * 0.62, 0.010 * S],
            [0, 0.013 * S]
        ], 6));
        const upAxis = new THREE.Vector3(0, 1, 0);
        const capQuat = new THREE.Quaternion();

        for (let i = 0; i < uniqueVerts.length; i++) {
            const v = uniqueVerts[i];
            const dir = v.clone().normalize();
            const capMesh = makeMesh(`d20_vertex_cap_${String(i + 1).padStart(2, '0')}`, capGeo, matMetal);
            capQuat.setFromUnitVectors(upAxis, dir);
            capMesh.quaternion.copy(capQuat);
            capMesh.position.copy(dir.multiplyScalar(L.rDie * 0.975));
            corePivot.add(capMesh);
        }
        capGeo.dispose();
    }

    // Optional hexagonal tabletop display cradle / rolling tray
    if (hasDisplayCradle) {
        const hexPts = (rad) => {
            const pts = [];
            for (let i = 0; i < 6; i++) {
                const ang = (i * Math.PI) / 3 + Math.PI / 6;
                pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
            }
            return pts;
        };

        const baseOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            hexPts(L.rCradle),
            L.cradleBedY,
            0.005 * S,
            { axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true }
        ));
        const baseOuterMesh = makeMesh('cradle_hex_base', baseOuterGeo, matWood);
        baseOuterMesh.position.set(0, L.cradleBedY * 0.5, 0);
        animGroup.add(markNamedPart(baseOuterMesh));
        baseOuterGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            hexPts(L.rCradle * 0.99),
            L.cradleH - L.cradleBedY + 0.006 * S,
            0.004 * S,
            {
                axis: 'y',
                cornerRadius: 0.012 * S,
                cornerSegments: 2,
                bevelSegments: 2,
                smoothBevel: true,
                holes: [hexPts(L.rCradle * 0.78).reverse()]
            }
        ));
        const rimMesh = makeMesh('cradle_hex_rim', rimGeo, matWood);
        rimMesh.position.set(0, L.cradleBedY + (L.cradleH - L.cradleBedY) * 0.5 - 0.002 * S, 0);
        animGroup.add(markNamedPart(rimMesh));
        rimGeo.dispose();

        const velvetGeo = makeBeveledExtrude(
            hexPts(L.rCradle * 0.76),
            0.006 * S,
            0.002 * S,
            { axis: 'y', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 1 }
        );
        const velvetMesh = makeMesh('cradle_velvet_bed', velvetGeo, matVelvet);
        velvetMesh.position.set(0, L.cradleBedY - 0.002 * S, 0);
        animGroup.add(markNamedPart(velvetMesh));
        velvetGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.cradleH * 0.96, 0.024 * S, 0.004 * S, 2, 2.35));
        const rivetGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 + Math.PI / 6;
            const cx = Math.cos(ang) * L.rCradle * 0.955;
            const cz = Math.sin(ang) * L.rCradle * 0.955;
            const clasp = makeMesh(`cradle_corner_clasp_${i + 1}`, claspGeo, matMetal);
            clasp.position.set(cx, L.cradleH * 0.50, cz);
            clasp.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(clasp);

            const rivet = makeMesh(`cradle_corner_rivet_${i + 1}`, rivetGeo, matMetal);
            rivet.position.set(
                Math.cos(ang) * L.rCradle * 0.89,
                L.cradleH + 0.003 * S,
                Math.sin(ang) * L.rCradle * 0.89
            );
            animGroup.add(rivet);
        }
        claspGeo.dispose();
        rivetGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.4));
        const plaqueHost = makeMesh('cradle_front_plaque', plaqueGeo, matMetal);
        plaqueHost.position.set(0, L.cradleH * 0.48, L.rCradle * 0.875);
        animGroup.add(markNamedPart(plaqueHost));
        plaqueGeo.dispose();

        mountSurfaceDecal('cradle_plaque_label', plaqueHost, matPlaque, [0.102 * S, 0.022 * S], {
            face: '+z',
            surfaceOffset: 0.0035 * S,
            parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.dieCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_d20_main',
        type: hasDisplayCradle ? 'box' : 'sphere',
        parentNode: animGroup,
        layer: 'pickup'
    });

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